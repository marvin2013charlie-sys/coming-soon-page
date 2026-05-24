from dotenv import load_dotenv
from pathlib import Path
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from fastapi import FastAPI, APIRouter, HTTPException, status, Depends, Request, Response
from fastapi.responses import PlainTextResponse, Response as FastAPIResponse
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import re
import logging
from datetime import datetime, timezone
import uuid
from bson import ObjectId
from models import WaitlistSignup, SignupResponse
from chat_models import ChatMessage, ChatResponse
from blog_models import LoginRequest, BlogCreate, BlogUpdate
from auth import (
    hash_password, verify_password,
    create_access_token, create_refresh_token,
    set_auth_cookies, clear_auth_cookies,
    get_current_user, seed_admin,
    check_brute_force, record_failed_login, clear_login_attempts,
)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Import services after logging is configured
from email_service import email_service
from chatbot_service import chatbot_service
from postcode_service import postcode_service


def _slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9\s-]", "", text)
    text = re.sub(r"[\s-]+", "-", text)
    return text.strip("-")[:80]


def _serialize_blog(doc: dict) -> dict:
    return {
        "id": str(doc["_id"]),
        "title": doc["title"],
        "slug": doc["slug"],
        "excerpt": doc["excerpt"],
        "content": doc["content"],
        "cover_image_url": doc.get("cover_image_url"),
        "category": doc["category"],
        "author": doc.get("author", "CivicBot Team"),
        "published": doc.get("published", True),
        "created_at": doc["created_at"],
        "updated_at": doc["updated_at"],
    }


# ------------------- Auth dependency wrapper -------------------
async def admin_required(request: Request) -> dict:
    user = await get_current_user(request, db)
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return user


# ------------------- Routes -------------------
@api_router.get("/")
async def root():
    return {"message": "CivicBot API is running"}


# ------------------- Auth Routes -------------------
@api_router.post("/auth/login")
async def auth_login(payload: LoginRequest, request: Request, response: Response):
    email = payload.email.strip().lower()
    ip = request.client.host if request.client else "unknown"
    identifier = f"{ip}:{email}"

    await check_brute_force(db, identifier)

    user = await db.users.find_one({"email": email})
    if not user or not verify_password(payload.password, user["password_hash"]):
        await record_failed_login(db, identifier)
        raise HTTPException(status_code=401, detail="Invalid email or password")

    await clear_login_attempts(db, identifier)
    user_id = str(user["_id"])
    access = create_access_token(user_id, email)
    refresh = create_refresh_token(user_id)
    set_auth_cookies(response, access, refresh)

    return {
        "id": user_id,
        "email": user["email"],
        "name": user.get("name", "Admin"),
        "role": user.get("role", "admin"),
        "access_token": access,
        "refresh_token": refresh,
    }


@api_router.post("/auth/logout")
async def auth_logout(response: Response, _user: dict = Depends(admin_required)):
    clear_auth_cookies(response)
    return {"success": True}


@api_router.get("/auth/me")
async def auth_me(user: dict = Depends(admin_required)):
    return {
        "id": user["_id"],
        "email": user["email"],
        "name": user.get("name", "Admin"),
        "role": user.get("role", "admin"),
    }


# ------------------- Waitlist Routes -------------------
@api_router.post("/waitlist/signup", response_model=SignupResponse, status_code=status.HTTP_201_CREATED)
async def signup_waitlist(signup_data: WaitlistSignup):
    try:
        existing = await db.waitlist.find_one({"email": signup_data.email.lower()})
        if existing:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"Email {signup_data.email} is already registered on the waitlist"
            )

        council_info = postcode_service.get_council_from_postcode(signup_data.postcode)
        if not council_info.get('valid'):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid UK postcode: {signup_data.postcode}"
            )

        entry = {
            "email": signup_data.email.lower(),
            "role": signup_data.role,
            "postcode": signup_data.postcode.upper(),
            "council_name": council_info.get('council_name'),
            "council_area": council_info.get('council_area'),
            "first_name": (signup_data.first_name or "").strip() or None,
            "issue": (signup_data.issue or "").strip() or None,
            "urgency": signup_data.urgency,
            "created_at": datetime.now(timezone.utc),
            "email_sent": False,
            "email_sent_at": None
        }
        result = await db.waitlist.insert_one(entry)
        logger.info(f"Waitlist entry created with ID: {result.inserted_id}")

        email_sent = email_service.send_confirmation_email(
            recipient_email=signup_data.email,
            role=signup_data.role
        )
        if email_sent:
            await db.waitlist.update_one(
                {"_id": result.inserted_id},
                {"$set": {"email_sent": True, "email_sent_at": datetime.now(timezone.utc)}}
            )

        return SignupResponse(
            success=True,
            message="Successfully joined the waitlist! Check your email for confirmation.",
            email=signup_data.email,
            council_name=council_info.get('council_name'),
            council_area=council_info.get('council_area'),
            postcode=signup_data.postcode.upper()
        )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"❌ Error processing waitlist signup: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while processing your signup. Please try again."
        )


@api_router.get("/waitlist/stats")
async def get_waitlist_stats(_user: dict = Depends(admin_required)):
    try:
        total = await db.waitlist.count_documents({})
        role_stats = {}
        for role in ["resident", "council", "curious"]:
            count = await db.waitlist.count_documents({"role": role})
            role_stats[role] = count
        emails_sent = await db.waitlist.count_documents({"email_sent": True})
        return {"total_signups": total, "emails_sent": emails_sent, "by_role": role_stats}
    except Exception as e:
        logger.error(f"Error retrieving stats: {e}")
        raise HTTPException(status_code=500, detail="Failed to retrieve statistics")


@api_router.get("/admin/waitlist")
async def get_all_waitlist_entries(_user: dict = Depends(admin_required)):
    try:
        entries = await db.waitlist.find().sort("created_at", -1).to_list(1000)
        for entry in entries:
            entry['_id'] = str(entry['_id'])
        return entries
    except Exception as e:
        logger.error(f"Error retrieving waitlist entries: {e}")
        raise HTTPException(status_code=500, detail="Failed to retrieve waitlist entries")


# ------------------- Blog Routes -------------------
@api_router.get("/blogs")
async def list_published_blogs():
    docs = await db.blogs.find({"published": True}).sort("created_at", -1).to_list(200)
    return [_serialize_blog(d) for d in docs]


@api_router.get("/blogs/{slug}")
async def get_blog_by_slug(slug: str):
    doc = await db.blogs.find_one({"slug": slug, "published": True})
    if not doc:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return _serialize_blog(doc)


@api_router.get("/admin/blogs")
async def admin_list_blogs(_user: dict = Depends(admin_required)):
    docs = await db.blogs.find().sort("created_at", -1).to_list(500)
    return [_serialize_blog(d) for d in docs]


@api_router.get("/admin/blogs/{blog_id}")
async def admin_get_blog(blog_id: str, _user: dict = Depends(admin_required)):
    try:
        doc = await db.blogs.find_one({"_id": ObjectId(blog_id)})
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid blog id")
    if not doc:
        raise HTTPException(status_code=404, detail="Blog not found")
    return _serialize_blog(doc)


@api_router.post("/admin/blogs", status_code=201)
async def admin_create_blog(payload: BlogCreate, _user: dict = Depends(admin_required)):
    slug = (payload.slug or _slugify(payload.title)).strip().lower()
    if not slug:
        raise HTTPException(status_code=400, detail="Could not derive slug")
    if await db.blogs.find_one({"slug": slug}):
        raise HTTPException(status_code=409, detail="A blog post with this slug already exists")
    now = datetime.now(timezone.utc)
    doc = {
        "title": payload.title.strip(),
        "slug": slug,
        "excerpt": payload.excerpt.strip(),
        "content": payload.content,
        "cover_image_url": payload.cover_image_url,
        "category": payload.category,
        "author": "CivicBot Team",
        "published": payload.published,
        "created_at": now,
        "updated_at": now,
    }
    result = await db.blogs.insert_one(doc)
    doc["_id"] = result.inserted_id
    return _serialize_blog(doc)


@api_router.put("/admin/blogs/{blog_id}")
async def admin_update_blog(blog_id: str, payload: BlogUpdate, _user: dict = Depends(admin_required)):
    try:
        oid = ObjectId(blog_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid blog id")
    existing = await db.blogs.find_one({"_id": oid})
    if not existing:
        raise HTTPException(status_code=404, detail="Blog not found")

    update_data = {k: v for k, v in payload.dict(exclude_unset=True).items() if v is not None}
    if "title" in update_data and "slug" not in update_data:
        update_data["slug"] = _slugify(update_data["title"])
    if "slug" in update_data:
        update_data["slug"] = update_data["slug"].strip().lower()
        clash = await db.blogs.find_one({"slug": update_data["slug"], "_id": {"$ne": oid}})
        if clash:
            raise HTTPException(status_code=409, detail="Slug already used by another post")
    update_data["updated_at"] = datetime.now(timezone.utc)

    await db.blogs.update_one({"_id": oid}, {"$set": update_data})
    updated = await db.blogs.find_one({"_id": oid})
    return _serialize_blog(updated)


@api_router.delete("/admin/blogs/{blog_id}")
async def admin_delete_blog(blog_id: str, _user: dict = Depends(admin_required)):
    try:
        oid = ObjectId(blog_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid blog id")
    result = await db.blogs.delete_one({"_id": oid})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Blog not found")
    return {"success": True}


# ------------------- Chat Route -------------------
@api_router.post("/chat", response_model=ChatResponse)
async def chat(message: ChatMessage):
    try:
        session_id = message.session_id or str(uuid.uuid4())
        bot_response = await chatbot_service.get_chat_response(
            user_message=message.message,
            session_id=session_id
        )
        chat_entry = {
            "session_id": session_id,
            "user_message": message.message,
            "bot_response": bot_response,
            "timestamp": datetime.now(timezone.utc)
        }
        await db.chat_history.insert_one(chat_entry)
        return ChatResponse(
            response=bot_response,
            session_id=session_id,
            timestamp=datetime.now(timezone.utc)
        )
    except Exception as e:
        logger.error(f"Error in chat endpoint: {e}")
        raise HTTPException(status_code=500, detail="Failed to process chat message")


# ------------------- SEO Route -------------------
SITE_BASE_URL = os.environ.get("SITE_BASE_URL", "https://civicbot.co.uk")

STATIC_PAGES = [
    ("/", "1.0", "weekly"),
    ("/about", "0.8", "monthly"),
    ("/insights", "0.9", "weekly"),
    ("/privacy", "0.5", "yearly"),
    ("/cookies", "0.5", "yearly"),
    ("/terms", "0.5", "yearly"),
]


@api_router.get("/sitemap.xml", include_in_schema=False)
async def sitemap():
    now = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    urls = []
    for path, prio, freq in STATIC_PAGES:
        urls.append(
            f"<url><loc>{SITE_BASE_URL}{path}</loc><lastmod>{now}</lastmod>"
            f"<changefreq>{freq}</changefreq><priority>{prio}</priority></url>"
        )
    try:
        blogs = await db.blogs.find({"published": True}).sort("updated_at", -1).to_list(500)
        for b in blogs:
            lastmod = (b.get("updated_at") or b.get("created_at"))
            lastmod_str = lastmod.strftime("%Y-%m-%d") if lastmod else now
            urls.append(
                f"<url><loc>{SITE_BASE_URL}/insights/{b['slug']}</loc>"
                f"<lastmod>{lastmod_str}</lastmod><changefreq>monthly</changefreq>"
                f"<priority>0.7</priority></url>"
            )
    except Exception as e:
        logger.error(f"sitemap blogs error: {e}")

    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>"
    )
    return FastAPIResponse(content=xml, media_type="application/xml")


# Include the router in the main app
app.include_router(api_router)

# CORS — use explicit origin so cookies work with credentials
frontend_origin = os.environ.get("FRONTEND_URL", "http://localhost:3000")
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=[frontend_origin, "https://civicbot.co.uk", "https://www.civicbot.co.uk"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def on_startup():
    await db.users.create_index("email", unique=True)
    await db.login_attempts.create_index("identifier")
    await db.blogs.create_index("slug", unique=True)
    await db.blogs.create_index("created_at")
    await seed_admin(db)
    logger.info("✅ Startup: indexes + admin seeded")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
