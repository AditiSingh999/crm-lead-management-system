# CRM Lead Management System

A full-stack CRM project built with:

- Frontend: Next.js + TypeScript + MUI
- Backend: Node.js + Express.js
- Database: MongoDB Atlas / local MongoDB
- Auth: JWT + bcrypt
- Roles: Admin, Sub Admin, Sales Executive, Viewer

## Features

- Login authentication
- Role-based access
- Admin dashboard
- User management
- Lead management
- Task management
- Follow-up tracking
- Status and priority filters
- Responsive UI
- REST API backend
- MongoDB database models
- Deployment-ready setup

## Folder Structure

```txt
crm-lead-management-system/
  backend/
  frontend/
```

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

Default login after seed:

```txt
Email: admin@crm.com
Password: Admin@123
```

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Deployment

Frontend can be deployed on Vercel.

Backend can be deployed on Render, Railway, or Cyclic.

MongoDB can be hosted on MongoDB Atlas.

## Resume Project Line

CRM Lead Management System — Developed a full-stack CRM platform using Next.js, Node.js, Express, MongoDB, JWT authentication, and role-based access control. Implemented lead tracking, task assignment, user management, dashboard analytics, responsive UI, and REST APIs.
