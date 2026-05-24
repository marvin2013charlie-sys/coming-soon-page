# CivicBot — Product Requirements Document

## Original Problem Statement
Build a landing page for CivicBot (a platform bridging residents and councils) that replicates a specific reference design. Include waitlist + postcode-to-council, ZeptoMail confirmations, AI chatbot, admin dashboard for signups, and standard informational pages.

## Tech Stack
- Frontend: React + Tailwind + Lucide icons, React Router, react-markdown, @tailwindcss/typography
- Backend: FastAPI + Motor (async MongoDB), bcrypt + PyJWT for auth
- Integrations: ZeptoMail (SMTP), postcodes.io (UK postcode → council), Gemini (chatbot) via Emergent LLM key

## Architecture
### Frontend (`/app/frontend/src/`)
- `App.js` — routes with AuthProvider + ProtectedRoute wrapping admin routes
- `context/AuthContext.jsx` — login/logout, auto-check session, withCredentials cookie flow
- `components/LandingPage.jsx` — hero + waitlist form, Insights link in nav, full footer
- `components/ThankYou.jsx` — confirmation with council info
- `components/About.jsx`, `TermsAndConditions.jsx`, `PrivacyPolicy.jsx`, `CookiePolicy.jsx` — static legal/info pages
- `components/Insights.jsx` — fetches `/api/blogs`, renders blog cards
- `components/BlogPost.jsx` — `/insights/:slug`, fetches single blog, renders markdown with typography styles
- `components/LoginPage.jsx` — admin login
- `components/ProtectedRoute.jsx` — auth gate
- `components/AdminDashboard.jsx` — protected waitlist viewer + Blog Manager link + Logout
- `components/BlogAdmin.jsx` — protected blog CRUD (list, create, edit, delete, draft/publish, markdown preview)
- `components/ChatbotWidget.jsx` — floating AI chat widget

### Backend (`/app/backend/`)
- `server.py` — FastAPI app, auth/blog/waitlist/chat routes, CORS, startup admin seeding + indexes
- `auth.py` — bcrypt hashing, JWT helpers, get_current_user, seed_admin, brute force tracking
- `models.py` — waitlist Pydantic models
- `blog_models.py` — BlogCreate / BlogUpdate / LoginRequest models
- `email_service.py`, `postcode_service.py`, `chatbot_service.py` — services

## Key API Endpoints
### Public
- POST `/api/waitlist/signup`
- GET `/api/blogs` — list published posts
- GET `/api/blogs/{slug}` — single post
- POST `/api/chat`

### Auth
- POST `/api/auth/login`
- POST `/api/auth/logout` (auth)
- GET `/api/auth/me` (auth)

### Admin-only (JWT cookie required)
- GET `/api/waitlist/stats`
- GET `/api/admin/waitlist`
- GET `/api/admin/blogs`
- POST `/api/admin/blogs`
- PUT `/api/admin/blogs/{id}`
- DELETE `/api/admin/blogs/{id}`

## DB Schema (`civicbot_db`)
- `waitlist`: { email, role, postcode, council_name, council_area, email_sent, created_at }
- `users`: { email (unique), password_hash (bcrypt), name, role, created_at }
- `blogs`: { title, slug (unique), excerpt, content, cover_image_url, category, author, published, created_at, updated_at }
- `login_attempts`: { identifier, attempts, locked_until } — brute force tracking
- `chat_history`: { session_id, user_message, bot_response, timestamp }

## Completed
- Landing page UI matching reference design
- Waitlist signup + ZeptoMail confirmation emails
- Postcode → council detection via postcodes.io
- Thank You page with dynamic council info
- About + Terms & Conditions pages
- AI Chatbot widget (Gemini)
- Social links (Instagram, LinkedIn)
- **[Feb 2026] Fix: `/about` blank page — added missing `Mail` lucide import**
- **[May 2026] Privacy Policy + Cookie Policy pages — UK GDPR / DPA 2018 / PECR compliant**
- **[May 2026] Insights page — initial coming-soon version**
- **[May 2026] Insights nav links added (top header + footer)**
- **[May 2026] Privacy Policy updated to UK Data Residency commitment**
- **[24 May 2026] Full blog/CMS system — MongoDB-backed, admin CRUD UI, Markdown content, cover image URL, category, draft/publish, slug auto-generation**
- **[24 May 2026] Admin auth — JWT cookies, bcrypt, brute force protection, admin seeding from .env; `/admin` and `/admin/blogs` are now protected**

## Backlog
### P1
- Cookie consent banner (PECR Reg. 6) — when analytics added
- Email unsubscribe flow

### P2
- Rate limiting on waitlist signup
- Pagination on admin dashboard & blog list (currently capped at 200/500)
- File upload for blog cover images (currently URL only)
- Tag/category filter on /insights

## Known Issues
None currently.

## Credentials & Keys
- Admin login: `admin@civicbot.co.uk` / `CivicBot2026!` (see `/app/memory/test_credentials.md`)
- ZeptoMail SMTP creds → backend `.env`
- Emergent LLM key → used for Gemini chatbot
- JWT_SECRET → backend `.env`
- postcodes.io → free public API, no key
