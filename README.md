# BloodBridge

BloodBridge is a blood donation management web application. Users can sign up and log in, register as blood donors, search donors by blood group, and find hospitals by city.

The project is organized as two flat source folders:

- **`backend/`** — Node.js + Express REST API with MySQL
- **`frontend/`** — React single-page application

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Prerequisites](#prerequisites)
4. [Project Structure](#project-structure)
5. [Quick Start](#quick-start)
6. [Database Setup](#database-setup)
7. [Backend Setup & Run](#backend-setup--run)
8. [Frontend Setup & Run](#frontend-setup--run)
9. [Environment Variables](#environment-variables)
10. [API Reference](#api-reference)
11. [Using the Application](#using-the-application)
12. [Troubleshooting](#troubleshooting)

---

## Features

- **User authentication** — Sign up and log in with email and password (passwords stored with bcrypt)
- **Donor registration** — Register donors with name, email, contact, blood group, and city
- **Donor search** — Find donors filtered by blood group (A+, A-, B+, B-, AB+, AB-, O+, O-)
- **Hospital lookup** — Search hospitals by city (Delhi, Mumbai, Bangalore, Gurgaon, etc.)
- **Session persistence** — Login state saved in browser `localStorage`

---

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React, React Router, Axios, CSS Modules |
| Backend  | Node.js, Express, bcryptjs          |
| Database | MySQL                               |
| Build    | Vite (frontend)                     |

---

## Prerequisites

Install the following before running the project:

| Tool       | Minimum Version | Download |
|------------|-----------------|----------|
| Node.js    | 18+             | https://nodejs.org |
| npm        | 9+ (bundled with Node.js) | — |
| MySQL      | 8.0+            | https://dev.mysql.com/downloads/ |

Verify installations:

```bash
node --version
npm --version
mysql --version
```

Make sure the MySQL server is **running** before starting the backend.

---

## Project Structure

```
.
├── backend/
│   ├── server.js              # Express app entry point
│   ├── db.js                  # MySQL connection pool
│   ├── authController.js      # Signup & login logic
│   ├── donorController.js     # Donor register & search
│   ├── hospitalController.js  # Hospital search (static data)
│   ├── validate.js            # Request validation middleware
│   ├── userModel.js           # User database queries
│   ├── donorModel.js          # Donor database queries
│   ├── authRoutes.js          # /api/auth routes
│   ├── donorRoutes.js         # /api/donor routes
│   ├── hospitalRoutes.js      # /api/hospital routes
│   └── schema.sql             # Database schema + sample data
│
├── frontend/
│   ├── main.jsx               # React entry point
│   ├── App.jsx                # Router & session handling
│   ├── App.css                # Global styles
│   ├── api.js                 # Axios API client
│   ├── AuthPage.jsx           # Login / signup page
│   ├── Dashboard.jsx          # Main dashboard
│   ├── Navbar.jsx             # Navigation bar
│   ├── Alert.jsx              # Alert messages
│   ├── DonorCard.jsx          # Donor result card
│   ├── HospitalCard.jsx       # Hospital result card
│   ├── LoadingSpinner.jsx     # Loading indicator
│   └── *.module.css           # Component-scoped styles
│
└── README.md
```

All source files live directly inside `backend/` and `frontend/` with no nested folders.

---

## Quick Start

Open **two terminals** — one for the backend, one for the frontend.

```bash
# Terminal 1 — Backend
cd backend
npm init -y
npm install express cors mysql2 bcryptjs
node server.js

# Terminal 2 — Frontend (after completing Frontend Setup below)
cd frontend
npm install
npm run dev
```

Then open the URL shown by Vite (usually `http://localhost:5173`).

---

## Database Setup

### Step 1: Start MySQL

Ensure your MySQL service is running.

**Windows (Services):** Start the "MySQL" service.

**Windows (command line):**

```bash
net start MySQL80
```

*(Service name may vary, e.g. `MySQL` or `MySQL80`.)*

### Step 2: Create the database

From the project root, run the schema file. Replace `root` with your MySQL username if different.

**Option A — Command line:**

```bash
cd backend
mysql -u root -p < schema.sql
```

Enter your MySQL password when prompted.

**Option B — MySQL Workbench / CLI:**

```sql
SOURCE C:/path/to/backend/schema.sql;
```

### Step 3: Verify

```bash
mysql -u root -p -e "USE bloodbridge; SHOW TABLES; SELECT COUNT(*) FROM donors;"
```

You should see tables `users` and `donors`, with 8 sample donor records.

### Default database settings

| Setting  | Default value  |
|----------|----------------|
| Host     | `localhost`    |
| User     | `root`         |
| Password | *(empty)*      |
| Database | `bloodbridge`  |

If your MySQL setup differs, set environment variables before starting the backend (see [Environment Variables](#environment-variables)).

---

## Backend Setup & Run

### Step 1: Install dependencies

```bash
cd backend
npm init -y
npm install express cors mysql2 bcryptjs
```

Optional — auto-restart on file changes during development:

```bash
npm install --save-dev nodemon
```

### Step 2: Start the server

```bash
node server.js
```

Or with nodemon:

```bash
npx nodemon server.js
```

### Step 3: Confirm it is running

You should see:

```
BloodBridge API running on http://localhost:5000
```

Test the health endpoint in a browser or with curl:

```bash
curl http://localhost:5000/api/health
```

Expected response:

```json
{ "success": true, "message": "BloodBridge API is running" }
```

The backend listens on **port 5000** by default.

---

## Frontend Setup & Run

The frontend folder contains React source files only. You need a small Vite setup to run them locally.

### Step 1: Create `package.json`

Inside the `frontend` folder, run:

```bash
cd frontend
npm init -y
npm pkg set type=module
npm pkg set scripts.dev="vite"
npm pkg set scripts.build="vite build"
npm pkg set scripts.preview="vite preview"
npm install react react-dom react-router-dom axios
npm install --save-dev vite @vitejs/plugin-react
```

### Step 2: Create `index.html`

Create `frontend/index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>BloodBridge</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/main.jsx"></script>
  </body>
</html>
```

### Step 3: Create `vite.config.js`

Create `frontend/vite.config.js`:

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

### Step 4: Start the dev server

```bash
npm run dev
```

Vite will print a local URL, typically:

```
http://localhost:5173
```

Open that URL in your browser. The frontend connects to the backend at `http://localhost:5000/api` (configured in `frontend/api.js`).

### Step 5: Production build (optional)

```bash
npm run build
npm run preview
```

---

## Environment Variables

The backend reads these optional environment variables. If not set, the defaults below are used.

| Variable      | Default       | Description              |
|---------------|---------------|--------------------------|
| `PORT`        | `5000`        | Backend server port      |
| `DB_HOST`     | `localhost`   | MySQL host               |
| `DB_USER`     | `root`        | MySQL username           |
| `DB_PASSWORD` | *(empty)*     | MySQL password           |
| `DB_NAME`     | `bloodbridge` | MySQL database name      |

**Windows PowerShell — run backend with custom DB password:**

```powershell
$env:DB_PASSWORD="your_mysql_password"
node server.js
```

**Windows CMD:**

```cmd
set DB_PASSWORD=your_mysql_password
node server.js
```

**Linux / macOS:**

```bash
DB_PASSWORD=your_mysql_password node server.js
```

---

## API Reference

Base URL: `http://localhost:5000/api`

### Health Check

| Method | Endpoint       | Description        |
|--------|----------------|--------------------|
| GET    | `/api/health`  | Check if API is up |

### Authentication

| Method | Endpoint          | Body                                      | Description       |
|--------|-------------------|-------------------------------------------|-------------------|
| POST   | `/api/auth/signup`| `{ username, email, password }`           | Register a user   |
| POST   | `/api/auth/login` | `{ email, password }`                     | Log in            |

**Signup example:**

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"john\",\"email\":\"john@example.com\",\"password\":\"secret123\"}"
```

**Login example:**

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"john@example.com\",\"password\":\"secret123\"}"
```

### Donors

| Method | Endpoint              | Body / Query                         | Description          |
|--------|-----------------------|--------------------------------------|----------------------|
| POST   | `/api/donor/register` | `{ name, email, contact, bloodGroup, city }` | Register a donor |
| GET    | `/api/donor/search`   | `?bloodGroup=A+`                     | Search by blood group |

**Valid blood groups:** `A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`

**Contact must be exactly 10 digits.**

**Search example:**

```bash
curl "http://localhost:5000/api/donor/search?bloodGroup=A%2B"
```

### Hospitals

| Method | Endpoint                | Query          | Description              |
|--------|-------------------------|----------------|--------------------------|
| GET    | `/api/hospital/search`  | `?city=Delhi`  | Find hospitals in a city |

**Search example:**

```bash
curl "http://localhost:5000/api/hospital/search?city=Delhi"
```

---

## Using the Application

Follow this order for a full test run:

1. **Start MySQL** and run `backend/schema.sql`.
2. **Start the backend** — `node server.js` in the `backend` folder.
3. **Start the frontend** — `npm run dev` in the `frontend` folder.
4. **Open** `http://localhost:5173` in your browser.
5. **Sign up** with a username, email, and password (minimum 6 characters).
6. **Log in** — you are redirected to the Dashboard.
7. **Register a donor** using the Donor Registration panel.
8. **Search donors** by selecting a blood group and clicking Search Donors.
9. **Find hospitals** by entering a city (e.g. `Delhi`, `Mumbai`, `Bangalore`).

Sample cities with hospital data: **Delhi**, **Mumbai**, **Bangalore**, **Gurgaon**.

The database also ships with 8 pre-loaded sample donors you can search immediately after setup.

---

## Troubleshooting

### Backend won't start — `ECONNREFUSED` or MySQL errors

- Confirm MySQL is running.
- Verify the database exists: `mysql -u root -p -e "SHOW DATABASES LIKE 'bloodbridge';"`
- Re-run `schema.sql` if tables are missing.
- Set `DB_PASSWORD` if your MySQL root user has a password.

### Frontend shows network errors / API calls fail

- Ensure the backend is running on port 5000.
- Test: `curl http://localhost:5000/api/health`
- If the backend uses a different port, update `API_BASE_URL` in `frontend/api.js`.

### `Cannot find module 'express'` (or similar)

Run `npm install express cors mysql2 bcryptjs` inside the `backend` folder.

### Port 5000 already in use

Start the backend on another port:

```powershell
$env:PORT=5001
node server.js
```

Then change `API_BASE_URL` in `frontend/api.js` to match.

### CORS errors

The backend enables CORS for all origins by default. If you changed `server.js`, ensure `app.use(cors())` is present.

### Signup returns "Email already registered"

That email is already in the `users` table. Use a different email or log in instead.

### Donor search returns empty results

- Confirm sample data loaded: `mysql -u root -p -e "SELECT * FROM bloodbridge.donors LIMIT 5;"`
- Use an exact valid blood group such as `A+` (URL-encoded as `A%2B` in curl).

---

## Development Notes

- Backend files use **CommonJS** (`require` / `module.exports`).
- Frontend files use **ES modules** (`import` / `export`).
- Hospital data in `hospitalController.js` is static (hardcoded list). Donor and user data is stored in MySQL.
- User passwords are hashed with **bcrypt** before being saved.
- Login sessions are stored in the browser's **localStorage** under the key `bloodbridge_user`.

---

## License

This project is provided as-is for educational and development purposes.
