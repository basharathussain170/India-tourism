# 🇮🇳 Incredible India - Full-Stack Tourism Website

A modern, fully-featured tourism website for exploring incredible destinations across India. Built with React, Node.js, Express, MongoDB, Tailwind CSS, and Framer Motion.

![India Tourism](https://img.shields.io/badge/Status-Complete-success)
![React](https://img.shields.io/badge/React-18.2-blue)
![Node.js](https://img.shields.io/badge/Node.js-16+-green)
![MongoDB](https://img.shields.io/badge/MongoDB-5.0+-green)

## ✨ Features

### 🎭 User Roles
- **Guest**: Browse tourist places without authentication
- **Normal User**: Like, comment, favorite places, view profile
- **Host**: All user features + add/edit/delete own tourist places

### 🏛️ Core Features
- ✅ Beautiful animated home page with India map background
- ✅ Dynamic background change based on state filter
- ✅ Advanced search and filtering (by state, district, name)
- ✅ Multiple sorting options (popularity, rating, distance, newest)
- ✅ Interactive map view with markers
- ✅ Image carousel for multiple photos
- ✅ Like, comment, and favorite system
- ✅ 5-star rating system
- ✅ Distance calculation from user location
- ✅ Profile page with activity history
- ✅ Smooth animations with Framer Motion
- ✅ Fully responsive design

## 🚀 Tech Stack

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- Framer Motion
- Axios
- Lucide Icons

### Backend
- Node.js
- Express
- MongoDB with Mongoose
- JWT Authentication
- Bcrypt
- CORS

## 📦 Installation

### Prerequisites
- Node.js v16 or higher
- MongoDB installed locally or MongoDB Atlas account
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/india-tourism
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Seed the database with sample data:
```bash
npm run seed
```

5. Start the server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🧪 Sample Login Credentials

After seeding the database, use these credentials:

**Host Accounts:**
- Email: `raj@example.com` / Password: `password123`
- Email: `priya@example.com` / Password: `password123`

**Normal User:**
- Email: `amit@example.com` / Password: `password123`