# 🚀 Team Task Manager (MERN Stack)

A production-ready full-stack Team Task Manager built using the MERN stack. This application allows teams to manage projects, assign tasks, and track progress efficiently with secure authentication and role-based access control.

---

## 📌 Overview

This application helps users:
- Create and manage projects
- Assign tasks to team members
- Track task progress
- Use role-based access (Admin / Member)

---

## 🛠️ Tech Stack

**Frontend (client)**
- React (Vite)
- Tailwind CSS
- Axios

**Backend (server)**
- Node.js
- Express.js

**Database**
- MongoDB (Mongoose)

**Authentication**
- JWT (JSON Web Tokens)
- bcrypt

---

## 📂 Project Structure

```bash
ethara.ai-project/
├── client/                 # Frontend (React + Vite)
│   ├── dist/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                 # Backend (Node + Express)
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```



## ✨ Features

### 🔐 Authentication
- User Signup & Login
- Password hashing (bcrypt)
- JWT-based authentication
- Protected routes

### 👥 Role-Based Access
- Admin: Full access (projects, tasks, users)
- Member: Limited to assigned tasks

### 📁 Project Management
- Create, update, delete projects
- Add team members
- View project details

### ✅ Task Management
- Create and assign tasks
- Update task status (Todo → In Progress → Done)
- Filter tasks by status, user, and project

### 📊 Dashboard
- Total tasks
- Completed tasks
- Pending tasks
- Overdue tasks

---

## ⚙️ Local Setup

### 1. Prerequisites
- Node.js (v20+)
- npm (v10+)
- MongoDB (local or Atlas)

### 2. Install Dependencies

cd server  
npm install  

cd ../client  
npm install  

### 3. Environment Variables

Create `server/.env`:

PORT=5000  
MONGO_URI=mongodb://127.0.0.1:27017/team_task_manager  
JWT_SECRET=your_secret_key  
JWT_EXPIRES_IN=7d  

### 4. Run the App

Backend:
cd server  
npm run dev  

Frontend:
cd client  
npm run dev  

### 5. Access

Frontend → http://localhost:5173  
Backend → http://localhost:5000  

---

## 🚀 Deployment (Railway)

1. Push project to GitHub  
2. Create project on Railway  
3. Add environment variables:

NODE_ENV=production  
MONGO_URI=your_mongodb_uri  
JWT_SECRET=your_secret_key  
JWT_EXPIRES_IN=7d  

4. Deploy backend  
5. Deploy frontend  

---

## 🔌 API Endpoints

Base URL: `/api`

Auth:
POST /auth/signup  
POST /auth/login  
GET /auth/me  

Projects:
GET /projects  
POST /projects  
GET /projects/:id  
PATCH /projects/:id  
DELETE /projects/:id  

Tasks:
GET /tasks  
GET /tasks/my-dashboard  
PATCH /tasks/:id  
DELETE /tasks/:id  

---

## 🧪 Error Handling

{
  "message": "Validation failed",
  "details": [
    {
      "field": "email",
      "message": "Valid email is required"
    }
  ]
}

---

## 📈 Future Improvements

- Real-time updates
- Notifications system
- File uploads
- Dark mode
- Activity logs

---

## 👨‍💻 Author

Dhairya

---

## ⭐ Support

If you like this project, give it a star ⭐
