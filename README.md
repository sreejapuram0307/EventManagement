# College Event Management System

Full-stack app: React + Tailwind CSS frontend, Node.js/Express backend, MongoDB database.

---

## Project Structure

```
/
├── backend/
│   ├── models/         # Mongoose schemas (User, Event, Registration)
│   ├── routes/         # Express route handlers
│   ├── middleware/      # JWT auth middleware
│   ├── server.js       # Entry point
│   ├── seed.js         # Database seed script
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/        # Axios instance
    │   ├── components/ # Navbar, EventCard, Spinner, Alert
    │   ├── context/    # AuthContext (JWT state)
    │   └── pages/      # Home, EventDetails, Register, AdminDashboard, Login, Signup
    └── public/
```

---

## Local Setup

### 1. MongoDB

Create a free cluster at https://cloud.mongodb.com, then copy your connection string.

### 2. Backend

```bash
cd backend
npm install

# Create .env from template
copy .env.example .env
# Edit .env and set MONGO_URI and JWT_SECRET

# Seed the database (creates admin + 2 sample events)
npm run seed

# Start the server
npm start
# Runs on http://localhost:5000
```

### 3. Frontend

```bash
cd frontend
npm install

# Create .env
echo REACT_APP_API_URL=http://localhost:5000 > .env

npm start
# Runs on http://localhost:3000
```

### Default Credentials (after seed)

| Role    | Email                | Password   |
|---------|----------------------|------------|
| Admin   | admin@college.edu    | admin123   |
| Student | jane@college.edu     | student123 |

---

## API Reference

| Method | Endpoint              | Auth     | Description                  |
|--------|-----------------------|----------|------------------------------|
| GET    | /events               | Public   | List all events               |
| GET    | /events/:id           | Public   | Get event details             |
| POST   | /events               | Admin    | Create event                  |
| PUT    | /events/:id           | Admin    | Update event                  |
| DELETE | /events/:id           | Admin    | Delete event                  |
| POST   | /register             | Public   | Register student for event    |
| GET    | /register             | Admin    | List all registrations        |
| POST   | /auth/login           | Public   | Login                         |
| POST   | /auth/register        | Public   | Create student account        |

---

## Deploy on Render

### Backend

1. Push code to GitHub
2. New Web Service → connect repo → set root to `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `PORT=5000`

### Frontend

1. New Static Site → connect repo → set root to `frontend`
2. Build command: `npm install && npm run build`
3. Publish directory: `build`
4. Add env var: `REACT_APP_API_URL=https://your-backend.onrender.com`

## Deploy on Vercel (Frontend only)

```bash
cd frontend
npx vercel --prod
# Set REACT_APP_API_URL in Vercel dashboard → Settings → Environment Variables
```

---

## Data Flow

```
User action (React)
  → axios (with JWT header)
    → Express route
      → Mongoose model
        → MongoDB Atlas
      ← JSON response
    ← axios response
  ← React state update → UI re-render
```
