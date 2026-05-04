# Subisha — MERN Portfolio

A simple full-stack personal portfolio built with **MongoDB, Express, React (Vite), and Node.js**.

## 📁 Folder Structure

```
portfolio/
├── server/                 # Node + Express + MongoDB API
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/Project.js
│   ├── models/Contact.js
│   ├── routes/projects.js
│   ├── routes/contact.js
│   ├── routes/auth.js
│   ├── seed.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── client/                 # React (Vite) frontend
    ├── src/
    │   ├── components/Navbar.jsx
    │   ├── components/ProjectCard.jsx
    │   ├── pages/Home.jsx
    │   ├── pages/About.jsx
    │   ├── pages/Projects.jsx
    │   ├── pages/Contact.jsx
    │   ├── pages/Admin.jsx
    │   ├── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── index.html
    ├── vite.config.js
    ├── .env.example
    └── package.json
```

## 🚀 Setup

### 1. Backend
```bash
cd server
npm install
cp .env.example .env       # then edit MONGO_URI
npm run seed               # (optional) inserts 2 sample projects
npm run dev                # runs on http://localhost:5000
```

### 2. Frontend
```bash
cd client
npm install
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm run dev                # runs on http://localhost:5173
```

### 3. MongoDB Atlas
1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Create a DB user, allow IP `0.0.0.0/0` (for dev)
3. Copy your connection string into `server/.env` as `MONGO_URI`

## 🔐 Admin

- Visit `/admin` on the frontend.
- Default password: `admin123` (change `ADMIN_PASSWORD` and `JWT_SECRET` in `server/.env`).
- After login you can add / edit / delete projects.

## 📡 API Endpoints

| Method | Endpoint              | Auth  | Description           |
|--------|-----------------------|-------|-----------------------|
| GET    | /api/projects         | —     | List all projects     |
| POST   | /api/projects         | ✅    | Add a project         |
| PUT    | /api/projects/:id     | ✅    | Update a project      |
| DELETE | /api/projects/:id     | ✅    | Delete a project      |
| POST   | /api/contact          | —     | Save a contact msg    |
| POST   | /api/auth/login       | —     | Returns JWT token     |
