# Team Task Manager

A production-ready full-stack Team Task Manager application built with React, Node.js, and MongoDB.

## Features

- **Authentication**: Secure signup/login with JWT and bcrypt.
- **Role-Based Access**: Admin (full access) and Member (limited to assigned tasks).
- **Project Management**: Create projects, add members (Admin only).
- **Task Tracking**: Create, assign, and update task status (Todo, In Progress, Done).
- **Dashboard**: Real-time task analytics and status summary.
- **Responsive UI**: Modern interface built with Tailwind CSS.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Lucide React, Axios, React Router.
- **Backend**: Node.js, Express, MongoDB, Mongoose.
- **Security**: JWT, Bcrypt.

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)

### Backend Setup
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/taskmanager
   JWT_SECRET=your_secret_key
   NODE_ENV=development
   ```
4. Start the server:
   ```bash
   npm start
   ```

### Frontend Setup
1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## API Documentation

### Auth
- `POST /api/auth/signup`: Register a new user
- `POST /api/auth/login`: Login and get JWT

### Projects
- `GET /api/projects`: Get all projects (Admin) or projects user is a member of (Member)
- `POST /api/projects`: Create a new project (Admin)
- `GET /api/projects/:id`: Get project details
- `POST /api/projects/:id/add-member`: Add a member by email (Admin)

### Tasks
- `GET /api/tasks`: Get all tasks (Admin) or tasks assigned to user (Member)
- `POST /api/tasks`: Create a new task (Admin)
- `PATCH /api/tasks/:id`: Update task status or details
- `DELETE /api/tasks/:id`: Delete a task (Admin)
