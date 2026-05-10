from fastapi import FastAPI, APIRouter, HTTPException, status
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from datetime import datetime
from models import WaitlistSignup, SignupResponse

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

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

# Import email service after logging is configured
from email_service import email_service


# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "CivicBot API is running"}

@api_router.post("/waitlist/signup", response_model=SignupResponse, status_code=status.HTTP_201_CREATED)
async def signup_waitlist(signup_data: WaitlistSignup):
    """
    Handle waitlist signup and send confirmation email
    """
    try:
        # Check if email already exists
        existing = await db.waitlist.find_one({"email": signup_data.email.lower()})
        if existing:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"Email {signup_data.email} is already registered on the waitlist"
            )
        
        # Create waitlist entry
        entry = {
            "email": signup_data.email.lower(),
            "role": signup_data.role,
            "created_at": datetime.utcnow(),
            "email_sent": False,
            "email_sent_at": None
        }
        
        # Insert into database
        result = await db.waitlist.insert_one(entry)
        logger.info(f"Waitlist entry created with ID: {result.inserted_id}")
        
        # Send confirmation email
        email_sent = email_service.send_confirmation_email(
            recipient_email=signup_data.email,
            role=signup_data.role
        )
        
        if email_sent:
            # Update entry to mark email as sent
            await db.waitlist.update_one(
                {"_id": result.inserted_id},
                {"$set": {
                    "email_sent": True,
                    "email_sent_at": datetime.utcnow()
                }}
            )
            logger.info(f"✅ Confirmation email sent to {signup_data.email}")
            
            return SignupResponse(
                success=True,
                message="Successfully joined the waitlist! Check your email for confirmation.",
                email=signup_data.email
            )
        else:
            logger.warning(f"⚠️ Email failed to send to {signup_data.email}")
            return SignupResponse(
                success=True,
                message="Joined waitlist, but confirmation email failed to send. We'll contact you soon!",
                email=signup_data.email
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
async def get_waitlist_stats():
    """Get waitlist statistics"""
    try:
        total = await db.waitlist.count_documents({})
        
        role_stats = {}
        for role in ["resident", "council", "curious"]:
            count = await db.waitlist.count_documents({"role": role})
            role_stats[role] = count
        
        emails_sent = await db.waitlist.count_documents({"email_sent": True})
        
        return {
            "total_signups": total,
            "emails_sent": emails_sent,
            "by_role": role_stats
        }
    except Exception as e:
        logger.error(f"Error retrieving stats: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to retrieve statistics"
        )

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
