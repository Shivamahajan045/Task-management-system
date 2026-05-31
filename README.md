# Task Manager

A full-stack task manager with JWT authentication and a Kanban-style board (Todo → In Progress → Done).

## Live Links

| Layer    | URL |
|----------|-----|
| Frontend | _Add after deploying to Vercel / Netlify / Render Static_ |
| Backend  | _Add after deploying to Render / Railway / Cyclic_ |

## Tech Stack

| Layer    | Technologies |
|----------|--------------|
| Frontend | React, Vite, React Router, Axios, React Bootstrap |
| Backend  | Node.js, Express, JWT, bcryptjs |
| Database | MongoDB Atlas |

## Project Structure

```
task-manager/
├── frontend/          # React SPA
├── backend/           # REST API
└── README.md
```

## Features

- Register & login with JWT (7-day expiry)
- Create, update, delete tasks
- Three stages: **Todo**, **In Progress**, **Done**
- Kanban columns with quick stage moves
- Loading spinners and error alerts on auth and task flows
- Responsive layout (3 columns on desktop, stacked on mobile)

## API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/register` | No | Register user |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | Yes | Current user |
| GET | `/api/tasks` | Yes | List user's tasks |
| POST | `/api/tasks` | Yes | Create task |
| PUT | `/api/tasks/:id` | Yes | Update task |
| DELETE | `/api/tasks/:id` | Yes | Delete task |
| GET | `/api/health` | No | Health check |

## Local Setup

### Prerequisites

- Node.js 18+
- MongoDB Atlas cluster (free tier)

### Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MONGODB_URI, JWT_SECRET, CLIENT_URL
npm install
npm run dev
```

Server runs at `http://localhost:5000`.

### Frontend

```bash
cd frontend
cp .env.example .env
# Set VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
```

App runs at `http://localhost:5173`.

## Deployment

### Backend (Render / Railway)

1. Push repo to GitHub.
2. Create a Web Service pointing to `backend/`.
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET` (long random string)
   - `CLIENT_URL` (your frontend URL)
   - `PORT` (often set by host)

### Frontend (Vercel / Netlify)

1. Root directory: `frontend/`
2. Build: `npm run build`
3. Output: `dist`
4. Environment: `VITE_API_URL=https://your-api.onrender.com/api`

## Technical Decisions

### Why MongoDB Atlas?

- Document model maps naturally to tasks (`title`, `stage`, `user` ref).
- Free Atlas tier is enough for this assignment.
- Mongoose gives schema validation and simple relations without SQL migrations.

### Why JWT over sessions?

- Stateless API fits SPA + separate frontend hosting.
- No server-side session store needed on free tiers.
- Tradeoff: tokens in `localStorage` are vulnerable to XSS; for production at scale, consider httpOnly cookies + refresh tokens.

### Why Kanban UI?

- Makes the three required stages visible at once.
- Quick “Move” dropdown avoids opening the modal for stage changes only.

## Assumptions & Tradeoffs

| Topic | Choice |
|-------|--------|
| Auth persistence | JWT in `localStorage` (simple; not ideal for high-security apps) |
| Task ownership | All task routes scoped to `req.user._id` |
| Password rules | Minimum 6 characters |
| No drag-and-drop | Dropdown stage change keeps bundle small and works on touch devices |
| AI-assisted build | Backend included per assignment rules when using Cursor |

## Author

Built as a take-home assignment submission.
