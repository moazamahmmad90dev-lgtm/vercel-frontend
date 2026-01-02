# Full-Stack Authentication App

A production-ready authentication system built with **Node.js, Express, MongoDB** (Backend) and **Vanilla HTML/CSS/JS** (Frontend).

## Features
- **Secure Authentication**: JWT-based session management.
- **Security**: Password hashing with bcrypt, input validation.
- **Frontend**: Responsive, modern Dark Theme UI.
- **Functionality**: Login, Register, Profile Update, Forgot Password.
- **Database**: MongoDB integration.

---

## Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (running locally or a cloud URI)

---

## Setup & Running

### 1. Database Setup
Ensure your MongoDB instance is running.
By default, the app connects to `mongodb://127.0.0.1:27017/authApp`.
The application will **automatically create** the database and collections upon the first registration.

#### Sample `mongosh` Commands
If you wish to manually create the database or inspect it using `mongosh`:

```js
// Switch to database (creates it if not exists)
use authApp

// Create collection
db.createCollection("users")

// Validating insertion (hashing must be done by app, but here is a sample raw insert)
db.users.insertOne({
  username: "admin",
  email: "admin@example.com",
  password: "hashed_password_string",
  createdAt: new Date()
})

// View users
db.users.find().pretty()
```

### 2. Backend (Server)
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   # Server runs on http://localhost:5000
   ```
   
   *Tip: Check `server/.env` if you need to change the port or MongoDB URI.*

### 3. Frontend (Client)
Since the frontend is Vanilla JS/HTML, you can serve it using any static file server.
1. **Option A (VS Code Live Server)**: Open `client/index.html` with Live Server.
2. **Option B (npx serve)**:
   ```bash
   npx serve client
   ```
   Then open the provided URL (e.g., `http://localhost:3000`).

---

## Project Structure

```
/client          # Frontend
  /css           # Styles (Dark Mode)
  /js            # Logic (Auth, API, Validation)
  *.html         # Pages

/server          # Backend
  /models        # Mongoose User Schema
  /routes        # Auth API Routes
  /middleware    # JWT Protection
  server.js      # Entry Point
```

## API Endpoints
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user details (Protected)
- `PUT /api/auth/profile` - Update details (Protected)
- `POST /api/auth/forgot-password` - Request reset
