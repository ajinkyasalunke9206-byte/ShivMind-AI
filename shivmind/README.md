# 🧠 SHIVMIND AI

> **AI-Powered Intelligence Platform** — Built for scale, designed for humans.

![ShivMind AI](https://img.shields.io/badge/ShivMind-AI%20Platform-6366f1?style=for-the-badge&logo=openai)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=for-the-badge&logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=for-the-badge&logo=postgresql)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Prerequisites](#prerequisites)
- [Local Setup](#local-setup)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Running the App](#running-the-app)
- [API Documentation](#api-documentation)
- [Deployment Guide](#deployment-guide)

---

## 🚀 Overview

ShivMind AI is an enterprise-grade AI intelligence platform that enables businesses to:
- Manage AI-powered workflows
- Monitor analytics in real-time
- Collaborate with team members
- Integrate with external AI services

---

## 🛠 Tech Stack

### Frontend
| Tech | Version | Purpose |
|------|---------|---------|
| Next.js | 15.x | React Framework |
| TypeScript | 5.x | Type Safety |
| Tailwind CSS | 3.x | Styling |
| Framer Motion | 11.x | Animations |
| ShadCN UI | Latest | UI Components |
| Recharts | 2.x | Data Visualization |
| React Hook Form | 7.x | Form Management |
| Zod | 3.x | Schema Validation |
| Axios | 1.x | HTTP Client |
| Zustand | 4.x | State Management |

### Backend
| Tech | Version | Purpose |
|------|---------|---------|
| Node.js | 20.x | Runtime |
| Express.js | 4.x | Web Framework |
| PostgreSQL | 16.x | Database |
| Prisma | 5.x | ORM |
| JWT | 9.x | Authentication |
| bcryptjs | 2.x | Password Hashing |
| express-rate-limit | 7.x | Rate Limiting |
| Zod | 3.x | Input Validation |

---

## 📁 Folder Structure

```
shivmind/
├── frontend/                    # Next.js Application
│   ├── components/
│   │   ├── ui/                  # ShadCN + custom base UI
│   │   ├── layout/              # Layout components
│   │   ├── dashboard/           # Dashboard-specific
│   │   └── landing/             # Landing page sections
│   ├── pages/
│   │   ├── index.tsx            # Landing page
│   │   ├── auth/
│   │   │   ├── login.tsx
│   │   │   └── signup.tsx
│   │   ├── dashboard/
│   │   │   ├── index.tsx
│   │   │   ├── analytics.tsx
│   │   │   ├── activity.tsx
│   │   │   └── settings.tsx
│   │   ├── _app.tsx
│   │   └── 404.tsx
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useToast.ts
│   │   └── useAnalytics.ts
│   ├── utils/
│   │   ├── api.ts
│   │   ├── validators.ts
│   │   └── helpers.ts
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── user.service.ts
│   │   └── analytics.service.ts
│   ├── types/
│   │   ├── auth.types.ts
│   │   ├── user.types.ts
│   │   └── api.types.ts
│   ├── styles/
│   │   └── globals.css
│   ├── public/
│   │   └── favicon.ico
│   ├── .env.example
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/                     # Express.js API
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── user.controller.ts
│   │   └── analytics.controller.ts
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── user.routes.ts
│   │   └── analytics.routes.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── role.middleware.ts
│   │   ├── validate.middleware.ts
│   │   └── rateLimit.middleware.ts
│   ├── models/
│   │   └── (Prisma handles models)
│   ├── config/
│   │   ├── database.ts
│   │   └── cors.ts
│   ├── utils/
│   │   ├── jwt.ts
│   │   ├── hash.ts
│   │   └── response.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── .env.example
│   ├── server.ts
│   └── package.json
│
└── README.md
```

---

## ✅ Prerequisites

```bash
node --version    # >= 20.x
npm --version     # >= 10.x
psql --version    # >= 16.x
```

---

## 🏗 Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourorg/shivmind-ai.git
cd shivmind-ai
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your values
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
cp .env.example .env.local
# Edit .env.local with your values
```

---

## 🔐 Environment Variables

### Backend `.env`

```env
# Server
NODE_ENV=development
PORT=5000

# Database
DATABASE_URL="postgresql://username:password@localhost:5432/shivmind_db"

# JWT
JWT_SECRET=your_super_secret_jwt_key_min_32_chars
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your_refresh_secret_key
JWT_REFRESH_EXPIRES_IN=30d

# CORS
FRONTEND_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

### Frontend `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_NAME=ShivMind AI
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 🗄 Database Setup

### Create Database

```bash
psql -U postgres
CREATE DATABASE shivmind_db;
\q
```

### Run Migrations

```bash
cd backend
npx prisma migrate dev --name init
```

### Seed Database

```bash
npx prisma db seed
```

### View Database (Prisma Studio)

```bash
npx prisma studio
```

---

## ▶️ Running the App

### Development Mode

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# Server starts at http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# App starts at http://localhost:3000
```

### Production Mode

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login user | No |
| POST | `/auth/refresh` | Refresh access token | No |
| POST | `/auth/logout` | Logout user | Yes |
| POST | `/auth/forgot-password` | Send reset email | No |
| POST | `/auth/reset-password` | Reset password | No |

### User Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/users/profile` | Get own profile | Yes |
| PUT | `/users/profile` | Update profile | Yes |
| PUT | `/users/password` | Change password | Yes |
| GET | `/users` | List all users | Admin |
| DELETE | `/users/:id` | Delete user | Admin |

### Analytics Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/analytics/overview` | Dashboard overview | Yes |
| GET | `/analytics/charts` | Chart data | Yes |
| GET | `/analytics/activity` | Activity logs | Yes |

### Example Request — Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@shivmind.ai", "password": "Admin@123"}'
```

### Example Response

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "clx...",
      "name": "Admin User",
      "email": "admin@shivmind.ai",
      "role": "ADMIN"
    },
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

---

## 🚀 Deployment Guide

### Frontend → Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo
4. Set root directory to `frontend`
5. Add environment variables from `.env.local`
6. Deploy!

### Backend → Render

1. Go to [render.com](https://render.com) → New Web Service
2. Connect GitHub repo
3. Set root directory to `backend`
4. Build command: `npm install && npm run build && npx prisma migrate deploy`
5. Start command: `npm start`
6. Add environment variables
7. Deploy!

### Database → Supabase (PostgreSQL)

1. Create account at [supabase.com](https://supabase.com)
2. New Project → copy `DATABASE_URL`
3. Set `DATABASE_URL` in backend environment
4. Run `npx prisma migrate deploy`

---

## 🌱 Default Seed Accounts

After running `npm run seed`:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@shivmind.ai | Admin@123 |
| User | user@shivmind.ai | User@123 |

---

## 📄 License

MIT License — © 2025 ShivMind AI

---

## 🤝 Contributing

1. Fork the repo
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open Pull Request

---

*Built with ❤️ by the ShivMind AI Team*
