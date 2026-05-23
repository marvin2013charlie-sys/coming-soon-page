# CivicBot — Product Requirements Document

## Original Problem Statement
Build a landing page for CivicBot (a platform bridging residents and councils) that replicates a specific reference design. Include:
- Waitlist form with postcode → council detection
- Live confirmation emails (ZeptoMail)
- AI chatbot widget (Gemini via Emergent LLM key)
- Admin dashboard to view signups
- Standard informational pages (About, Terms & Conditions)

## Tech Stack
- Frontend: React + Tailwind + Lucide icons, React Router
- Backend: FastAPI + Motor (async MongoDB)
- Integrations: ZeptoMail (SMTP), postcodes.io (UK postcode → council), Gemini (chatbot) via Emergent LLM key

## Architecture
### Frontend (`/app/frontend/src/`)
- `App.js` — routes: `/`, `/thank-you`, `/about`, `/terms`, `/admin`
- `components/LandingPage.jsx` — hero + waitlist form
- `components/ThankYou.jsx` — confirmation with council info
- `components/About.jsx` — about content
- `components/TermsAndConditions.jsx` — T&Cs
- `components/AdminDashboard.jsx` — waitlist viewer (currently public)
- `components/ChatbotWidget.jsx` — floating AI chat widget

### Backend (`/app/backend/`)
- `server.py` — FastAPI app + routes
- `models.py` — Pydantic models
- `email_service.py` — ZeptoMail SMTP
- `postcode_service.py` — postcodes.io wrapper
- `chatbot_service.py`, `chat_models.py` — Gemini chatbot

## Key API Endpoints
- POST `/api/waitlist/signup`
- GET `/api/waitlist`
- GET `/api/waitlist/stats`
- GET `/api/admin/waitlist`
- POST `/api/chat`

## DB Schema (`civicbot_db`)
- `waitlist`: { email, role, postcode, council_name, council_area, email_sent, created_at }

## Completed
- Landing page UI matching reference design
- Waitlist signup + ZeptoMail confirmation emails
- Postcode → council detection via postcodes.io
- Thank You page with dynamic council info
- About + Terms & Conditions pages
- Admin Dashboard (signups view + CSV export)
- AI Chatbot widget (Gemini)
- Social links (Instagram, LinkedIn)
- **[Feb 2026] Fix: `/about` blank page — added missing `Mail` lucide import in About.jsx**
- **[May 2026] Privacy Policy page (`/privacy`) — UK GDPR / DPA 2018 / PECR compliant**
- **[May 2026] Cookie Policy page (`/cookies`) — PECR & ICO-aligned with category table**
- **[May 2026] Insights page (`/insights`) — coming soon hub for council updates, 3 preview cards, waitlist CTA**
- **[May 2026] Top nav: Insights link on Landing header; Footer: Privacy, Cookie, Insights, Terms links**

## Backlog
### P1
- Add password/auth protection on `/admin` (currently public — anyone with the URL can view signups)

### P2
- Email unsubscribe flow
- Rate limiting on waitlist signup
- Pagination on admin dashboard table

## Known Issues
None currently.

## Credentials & Keys
- ZeptoMail SMTP creds → backend `.env`
- Emergent LLM key → used for Gemini chatbot
- postcodes.io → free public API, no key
