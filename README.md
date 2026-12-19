# Potential Coaching Classes (PC²) — Web Portal

[![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)
[![Deployed on Render](https://img.shields.io/badge/Backend-Render-46E3B7?style=flat-square&logo=render&logoColor=black)](https://render.com/)

A full-stack educational portal built for **Potential Coaching Classes (PC²)** to centralize study materials, board exam preparation, topper showcases, and real-time announcements for students in **Classes 10, 11, and 12 (PCM & PCB streams)**.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Prerequisites](#-prerequisites)
- [Local Development Setup](#-local-development-setup)
- [Environment Variables](#-environment-variables)
- [Deployment Guide](#-deployment-guide)
- [Security Best Practices](#-security-best-practices)
- [Author](#-author)
- [License](#-license)

---

## 📖 Overview

**Potential Coaching Classes (PC²)** serves students preparing for Board Exams as well as competitive entrances like MHT-CET, JEE, NEET, and IMU-CET. This web portal replaces scattered PDFs and messaging groups with a single, authenticated platform where students can:

- Browse and download **chapter-wise notes** and **board Previous Year Questions (PYQs)**.
- View verified **student results and topper achievements** in the Hall of Fame.
- Receive instant **Web Push notifications** whenever new study materials or announcements are posted.

Admins (whitelisted by email) have a streamlined dashboard to upload, organize, and manage study resources backed by Cloudinary storage.

---

## ✨ Key Features

### Student Portal
* **Class & Stream Filtering:** Clean organization across Classes 10, 11, and 12, split by PCM (Physics, Chemistry, Mathematics) and PCB (Physics, Chemistry, Biology) streams.
* **Notes & Board PYQs Library:** Fast access to chapter-wise study notes and previous year question papers hosted on Cloudinary.
* **Hall of Fame / Results Showcase:** Responsive testimonial and results gallery featuring student portraits, percentage/percentile badges, and exam tags (e.g., CBSE X, CET, IMU-CET) with a mobile swipe carousel and desktop split layout.
* **Web Push Notifications:** Browser push notifications using the Web Push API & VAPID keys to alert students about new uploads and important updates.

### Authentication & Security
* **Email Verification with OTP:** Secure signup flow powered by **Nodemailer + Brevo SMTP**, delivering time-sensitive OTP codes directly to the user's inbox.
* **JWT & HTTP-Only Cookies:** Stateless authentication stored safely in HTTP-only cookies to mitigate XSS risks.
* **Loading & Verification States:** Dedicated loaders and clear feedback on signup and email verification screens.

### Admin & Observability
* **Email-Whitelisted Admin Panel:** Restricts upload and management privileges exclusively to approved administrator email addresses.
* **User & Download Activity Logging:** Tracks user engagement and study material downloads for institute insights.
* **Visitor Analytics:** Integrated with `@vercel/analytics` for lightweight traffic monitoring.

---

## 🛠️ Tech Stack

### Frontend
* **Framework:** React (with Vite)
* **Styling:** Tailwind CSS
* **Typography:** Plus Jakarta Sans
* **Routing:** React Router (with SPA rewrite rules via `vercel.json`)
* **Analytics:** `@vercel/analytics`

### Backend
* **Runtime & Framework:** Node.js & Express.js
* **Database:** MongoDB Atlas with Mongoose ODM
* **File & Media Storage:** Cloudinary
* **Email Service:** Nodemailer via Brevo SMTP (port `2525`)
* **Push Notifications:** `web-push` (VAPID)
* **Authentication:** JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `cookie-parser`
* **CORS:** Configured specifically for local dev and deployed Vercel origins

### Hosting & Infrastructure
* **Frontend Hosting:** Vercel
* **Backend Hosting:** Render
* **Version Control:** Git & GitHub

---

## 📁 Project Architecture

```text
Potential-coaching-classes-portal/
├── frontend/                   # React + Vite client application
│   ├── public/                 # Static assets & service worker (push notifications)
│   ├── src/
│   │   ├── assets/             # Images, student portraits, and icons
│   │   ├── components/         # Reusable UI components (Navbar, Results, Loaders, etc.)
│   │   ├── pages/              # Route views (Home, Notes, PYQs, SignUp, VerifyEmail, Admin)
│   │   ├── context/            # Auth & app state providers
│   │   └── App.jsx
│   ├── vercel.json             # SPA routing configuration for Vercel
│   ├── package.json
│   └── .env                    # Frontend environment variables (gitignored)
│
├── backend/                    # Node.js + Express REST API
│   ├── config/                 # Database, Cloudinary, and Mailer configs
│   ├── controllers/            # Route handlers (auth, materials, push, logs)
│   ├── middleware/             # Auth verification & admin whitelist guards
│   ├── models/                 # Mongoose schemas (User, Material, ActivityLog, Subscription)
│   ├── routes/                 # API route definitions
│   ├── utils/                  # Token cookie helper (generateTokenAndSetCookie.js), etc.
│   ├── server.js               # Entry point
│   ├── package.json
│   └── .env                    # Backend environment variables (gitignored)
│
├── .gitignore                  # Excludes node_modules, .env, build artifacts
└── README.md
```

---

## 💻 Prerequisites

Before running this project locally, make sure you have:

* **Node.js** `v18+` and **npm** installed
* A **MongoDB Atlas** cluster and database user
* A **Cloudinary** account (for hosting PDFs and images)
* A **Brevo** account with SMTP credentials (for OTP email verification)
* A pair of **VAPID keys** (can be generated via `npx web-push generate-vapid-keys`)

---

## 🚀 Local Development Setup

### 1. Clone the Repository
```bash
git clone [https://github.com/VedantMeshram76/Potential-coaching-classes-portal.git](https://github.com/VedantMeshram76/Potential-coaching-classes-portal.git)
cd Potential-coaching-classes-portal
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/` using the template in the [Environment Variables](#-environment-variables) section below, then start the server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
```
Create a `.env` file inside `frontend/` using the template below, then launch the Vite dev server:
```bash
npm run dev
```
By default, the frontend runs at `http://localhost:5173` and communicates with the backend API.

---

## 🔐 Environment Variables

### Backend (`backend/.env`)
```env
# Server & Database
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>

# Auth & Client CORS
JWT_SECRET=your_strong_random_jwt_secret
CLIENT_URL=http://localhost:5173

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Brevo SMTP (Nodemailer)
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=2525
SMTP_USER=your_brevo_smtp_login
SMTP_PASS=your_brevo_smtp_key
SENDER_EMAIL=your_verified_sender_email

# Web Push Notifications
VAPID_PUBLIC_KEY=your_vapid_public_key
VAPID_PRIVATE_KEY=your_vapid_private_key

# Admin Access Control (comma-separated)
ADMIN_EMAILS=admin1@example.com,admin2@example.com
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000
VITE_VAPID_PUBLIC_KEY=your_vapid_public_key
```

---

## 🌐 Deployment Guide

### Backend on Render
1. Connect your GitHub repository to **Render** as a new **Web Service**.
2. Set the **Root Directory** to `backend`.
3. Set the **Build Command** to `npm install` and the **Start Command** to `npm start` (or `node server.js`).
4. Add all variables from `backend/.env` in the **Environment** tab (set `NODE_ENV=production` and `CLIENT_URL` to your deployed Vercel domain).

### Frontend on Vercel
1. Import your GitHub repository into **Vercel**.
2. Set the **Root Directory** to `frontend`.
3. Ensure `vercel.json` is present in `frontend/` to handle client-side SPA routing rewrites.
4. Add `VITE_API_URL` (pointing to your Render backend URL) and `VITE_VAPID_PUBLIC_KEY` in Vercel's **Environment Variables** settings.
5. Deploy!

---

## 🛡️ Security Best Practices

* **Never commit `.env` files:** Verify `.env` is listed in your root `.gitignore` before running `git add`.
* **If a secret is accidentally pushed:** Immediately rotate the exposed credential (e.g., MongoDB Atlas password, Cloudinary secret, Brevo SMTP key), untrack the file with `git rm --cached .env`, and update the rotated value in Render/Vercel.
* **Cookie & CORS Hygiene:** Keep `CLIENT_URL` strictly scoped to your local and production origins, and use `httpOnly`, `secure`, and appropriate `sameSite` flags in production.

---

## 👨‍💻 Author

**Vedant Meshram**  
B.Tech Computer Science (CSE'28) — Government College of Engineering, Amravati  
GitHub: [@VedantMeshram76](https://github.com/VedantMeshram76)

---

## 📄 License

This project is developed for **Potential Coaching Classes (PC²)**. All rights reserved.
