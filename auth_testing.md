# Auth Testing Playbook — CivicBot

## Admin Credentials
- Email: `admin@civicbot.co.uk`
- Password: (removed - set via the ADMIN_PASSWORD environment variable)

## Step 1 — MongoDB Verification
```
mongosh
use civicbot_db
db.users.find({role: "admin"}).pretty()
db.users.findOne({role: "admin"}, {password_hash: 1})
```
Expected: bcrypt hash starting with `$2b$`. Index on `users.email` unique. Index on `blogs.slug` unique. Index on `login_attempts.identifier`.

## Step 2 — Login API
```
curl -c cookies.txt -X POST http://localhost:8001/api/auth/login \
  -H "Content-Type: application/json" \
    -d '{"email":"admin@civicbot.co.uk","password":"<ADMIN_PASSWORD>"}'
```
Expected: HTTP 200, body returns `{ id, email, name, role: "admin" }`, response sets `access_token` + `refresh_token` cookies (httpOnly).

## Step 3 — Protected /me
```
curl -b cookies.txt http://localhost:8001/api/auth/me
```
Expected: 200 with same user object.

## Step 4 — Unauthorised access
```
curl -i http://localhost:8001/api/admin/blogs
curl -i http://localhost:8001/api/admin/waitlist
```
Expected: 401 Not authenticated for both.

## Step 5 — Blog CRUD (with auth cookie)
Create:
```
curl -b cookies.txt -X POST http://localhost:8001/api/admin/blogs \
  -H "Content-Type: application/json" \
  -d '{"title":"Hello","excerpt":"First post excerpt here","content":"# Hello\n\nFirst post body content","category":"Updates"}'
```
List public:
```
curl http://localhost:8001/api/blogs
```
Get single by slug:
```
curl http://localhost:8001/api/blogs/hello
```

## Step 6 — Brute force
5 wrong passwords from same IP/email → 6th call returns 429.

## Step 7 — Logout
```
curl -b cookies.txt -X POST http://localhost:8001/api/auth/logout
```
Expected: 200, cookies cleared.
