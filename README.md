# Ethara Team Task Manager

Ethara Team Task Manager is a full-stack project and task management application for teams that need a clean workspace to organize projects, assign work, track progress, and manage delivery. The app includes JWT authentication, role-based access, project membership, task assignment, dashboard analytics, and a modern responsive React interface.

## Features

- **Modern authentication UI** with signup and login screens, dark gradient glass styling, and an AI-generated visual theme.
- **JWT authentication** for protected frontend and backend routes.
- **Password hashing** with bcrypt before users are stored in MongoDB.
- **Role-based access control** with `admin` and `member` roles.
- **Project management** for creating projects, viewing project details, and adding team members.
- **Task management** for creating tasks, assigning members, choosing due dates, and updating status.
- **Task statuses**: `todo`, `in-progress`, and `done`.
- **Dashboard overview** with task totals, completed tasks, pending tasks, overdue tasks, and recent work.
- **Responsive frontend** built with React, Vite, Tailwind CSS, and Lucide icons.
- **Reusable UI components** for buttons, inputs, cards, badges, modals, avatars, loaders, and layout panels.

## Tech Stack

### Frontend

- React 19
- Vite 6
- React Router
- Axios
- Tailwind CSS 4
- Lucide React
- clsx
- tailwind-merge

### Backend

- Node.js
- Express 5
- MongoDB
- Mongoose
- JSON Web Tokens
- bcryptjs
- CORS
- dotenv

## Project Structure

```text
ethara.ai project/
|-- client/
|   |-- src/
|   |   |-- assets/
|   |   |   `-- auth-ai-theme.png
|   |   |-- components/
|   |   |   |-- layout/
|   |   |   |-- ui/
|   |   |   |-- AuthShell.jsx
|   |   |   `-- Layout.jsx
|   |   |-- context/
|   |   |   `-- AuthContext.jsx
|   |   |-- pages/
|   |   |   |-- Dashboard.jsx
|   |   |   |-- Login.jsx
|   |   |   |-- ProjectDetails.jsx
|   |   |   |-- Projects.jsx
|   |   |   |-- Signup.jsx
|   |   |   `-- Tasks.jsx
|   |   |-- services/
|   |   |   `-- api.js
|   |   |-- utils/
|   |   |   `-- cn.js
|   |   |-- App.jsx
|   |   |-- index.css
|   |   `-- main.jsx
|   |-- package.json
|   |-- tailwind.config.js
|   `-- vite.config.js
|-- server/
|   |-- config/
|   |   `-- db.js
|   |-- controllers/
|   |   |-- auth.js
|   |   |-- projects.js
|   |   `-- tasks.js
|   |-- middleware/
|   |   `-- auth.js
|   |-- models/
|   |   |-- Project.js
|   |   |-- Task.js
|   |   `-- User.js
|   |-- routes/
|   |   |-- auth.js
|   |   |-- projects.js
|   |   `-- tasks.js
|   |-- package.json
|   `-- server.js
`-- README.md
```

## Prerequisites

Install these before running the project:

- Node.js 18 or newer
- npm
- MongoDB locally, or a MongoDB Atlas connection string

Recommended:

- VS Code or another modern editor
- MongoDB Compass for viewing local database data
- Postman, Insomnia, or Thunder Client for API testing

## Environment Variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ethara-task-manager
JWT_SECRET=replace_with_a_long_random_secret
NODE_ENV=development
```

Optional frontend environment file inside `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

If `VITE_API_URL` is not set, the frontend defaults to:

```text
http://localhost:5000/api
```

## Installation

Install backend dependencies:

```bash
cd server
npm install
```

Install frontend dependencies:

```bash
cd ../client
npm install
```

## Running The App

Start MongoDB first if you are using a local database.

Start the backend:

```bash
cd server
npm start
```

The backend runs on:

```text
http://localhost:5000
```

Start the frontend in a second terminal:

```bash
cd client
npm run dev
```

The frontend usually runs on:

```text
http://localhost:5173
```

Open the app in your browser:

```text
http://localhost:5173
```

## Available Scripts

### Frontend

Run the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

### Backend

Start the Express server:

```bash
npm start
```

The backend currently does not include a test suite.

## User Roles

### Admin

Admins can:

- Create projects
- Add members to projects
- Create tasks inside projects
- Assign tasks to project members
- Update task status
- View dashboard analytics

### Member

Members can:

- View projects where they are a member
- View tasks assigned to them
- Update task status where allowed by the backend logic

## Application Flow

1. A user signs up with name, email, password, and role.
2. The backend hashes the password and stores the user in MongoDB.
3. The user logs in and receives a JWT.
4. The frontend stores the token in `localStorage`.
5. Axios attaches the token to protected API requests through the `Authorization` header.
6. Admin users create projects.
7. Admin users add members to projects by email.
8. Admin users create tasks inside project detail pages.
9. Tasks can be assigned to project members and tracked through status changes.
10. The dashboard summarizes task progress.

## API Reference

Base URL:

```text
http://localhost:5000/api
```

Protected routes require:

```http
Authorization: Bearer <jwt_token>
```

### Auth Routes

#### Register User

```http
POST /auth/signup
```

Example body:

```json
{
  "name": "Kapil Sharma",
  "email": "kapil@example.com",
  "password": "password123",
  "role": "admin"
}
```

#### Login User

```http
POST /auth/login
```

Example body:

```json
{
  "email": "kapil@example.com",
  "password": "password123"
}
```

### Project Routes

#### Get Projects

```http
GET /projects
```

Returns projects visible to the authenticated user.

#### Get Project By ID

```http
GET /projects/:id
```

Returns one project with populated project data.

#### Create Project

```http
POST /projects
```

Example body:

```json
{
  "name": "Website Redesign",
  "description": "Refresh the marketing site and improve conversion."
}
```

#### Add Member To Project

```http
POST /projects/:id/add-member
```

Example body:

```json
{
  "email": "teammate@example.com"
}
```

### Task Routes

#### Get Tasks

```http
GET /tasks
```

Returns tasks visible to the authenticated user.

#### Get Tasks For A Project

```http
GET /tasks/:projectId
```

Returns tasks for a specific project.

#### Create Task

```http
POST /tasks
```

Example body:

```json
{
  "title": "Design login page",
  "description": "Create a polished auth screen for signup and login.",
  "projectId": "PROJECT_ID",
  "assignedTo": "USER_ID",
  "dueDate": "2026-05-10"
}
```

#### Update Task

```http
PATCH /tasks/:id
```

Example body:

```json
{
  "status": "in-progress"
}
```

#### Delete Task

```http
DELETE /tasks/:id
```

Deletes a task by ID.

## Data Models

### User

```js
{
  name: String,
  email: String,
  password: String,
  role: 'admin' | 'member',
  createdAt: Date,
  updatedAt: Date
}
```

### Project

```js
{
  name: String,
  description: String,
  createdBy: ObjectId<User>,
  members: ObjectId<User>[],
  createdAt: Date,
  updatedAt: Date
}
```

### Task

```js
{
  title: String,
  description: String,
  projectId: ObjectId<Project>,
  assignedTo: ObjectId<User>,
  status: 'todo' | 'in-progress' | 'done',
  dueDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## Frontend Pages

### Login

Route:

```text
/login
```

Allows existing users to sign in and receive a JWT.

### Signup

Route:

```text
/signup
```

Allows new users to create an account and choose a role.

### Dashboard

Route:

```text
/
```

Shows a summary of total tasks, completed tasks, pending tasks, overdue tasks, and recent tasks.

### Projects

Route:

```text
/projects
```

Shows all visible projects. Admin users can create new projects from this page.

### Project Details

Route:

```text
/projects/:id
```

Shows project tasks, project members, task progress, and admin controls for adding members and creating tasks.

### Tasks

Route:

```text
/tasks
```

Shows searchable and filterable tasks. Users can update task status from this page.

## UI Notes

- The app uses Tailwind CSS 4.
- `client/src/index.css` uses the Tailwind v4 import style:

```css
@import "tailwindcss";
@config "../tailwind.config.js";
```

- The auth screens use `client/src/components/AuthShell.jsx`.
- The auth visual background is stored at:

```text
client/src/assets/auth-ai-theme.png
```

- Standard light form fields use the default `Input` theme.
- Dark glass form fields use:

```jsx
<Input theme="glass" />
```

## Development Notes

- Keep API calls in `client/src/services/api.js`.
- Keep authentication state in `client/src/context/AuthContext.jsx`.
- Reuse UI components from `client/src/components/ui`.
- Admin-only UI controls are conditionally rendered from the authenticated user role.
- Task creation happens from a specific project page because every task requires a `projectId`.
- Do not commit real `.env` files or production secrets.

## Troubleshooting

### MongoDB connection fails

Check that:

- MongoDB is running locally, or your Atlas URI is correct.
- `MONGO_URI` exists in `server/.env`.
- Your IP is allowed in MongoDB Atlas if using Atlas.

### Frontend cannot reach backend

Check that:

- The backend is running on port `5000`.
- `VITE_API_URL` points to the correct backend URL.
- CORS is enabled on the backend.

### Protected API requests fail

Check that:

- You are logged in.
- A token exists in browser `localStorage`.
- The request includes `Authorization: Bearer <token>`.
- `JWT_SECRET` is set on the backend.

### Styling looks broken

Check that:

- You are using Tailwind CSS 4 syntax in `index.css`.
- The frontend dev server has been restarted after CSS config changes.
- The imported CSS file is `client/src/index.css`.

## Production Build

Build the frontend:

```bash
cd client
npm run build
```

The production files are generated in:

```text
client/dist
```

Run a local preview:

```bash
npm run preview
```

For production deployment, host the frontend build output and deploy the backend with these environment variables:

```env
PORT=5000
MONGO_URI=your_production_mongodb_uri
JWT_SECRET=your_production_jwt_secret
NODE_ENV=production
```

Also set the frontend API URL:

```env
VITE_API_URL=https://your-backend-domain.com/api
```

## Security Notes

- Passwords are hashed with bcrypt before being stored.
- JWTs are signed with `JWT_SECRET`.
- Keep `JWT_SECRET` long, random, and private.
- Do not expose MongoDB credentials in frontend code.
- Do not commit `.env` files.
- Use HTTPS in production.

## Future Improvements

- Add automated backend tests.
- Add frontend component tests.
- Add form-level validation messages.
- Add task delete/edit controls in the UI.
- Add project edit and archive flows.
- Add user profile management.
- Add activity logs and notifications.
- Add pagination for large project/task lists.
- Add deployment configuration for Vercel, Netlify, Render, Railway, or Docker.

## License

This project currently uses the license defined in `server/package.json` (`ISC`). Update this section if you choose a different license for the full repository.
