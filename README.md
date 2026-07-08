# S.F. Memorial ERP

A full-stack school ERP platform built for S.F. Memorial School. The project combines a modern React frontend with an Express and MongoDB backend to manage school operations through dedicated admin, teacher, and student experiences.

## Overview

This repository is structured as a two-part application:

- `Client/` contains the Vite + React frontend.
- `server/` contains the Express API and MongoDB models.

The current implementation focuses on a polished school operations workflow with seeded demo data for local development and evaluation.

## Core Features

- Role-based authentication for super admin, admin, principal, and teacher users
- Dedicated student portal login using student ID or roll number with date of birth
- Admin dashboard for school-wide operational visibility
- Teacher workspace for schedule review, homework publishing, and assignment management
- Student dashboard for attendance, timetable, fees, results, notices, and documents
- Notice publishing and visibility controls for different audiences
- Attendance and fee management workflows
- ERP overview endpoints backed by seeded academic and operational data

## Tech Stack

### Frontend

- React 19
- Vite
- React Router
- Axios
- Tailwind CSS
- Framer Motion
- Lucide React

### Backend

- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication
- bcryptjs
- dotenv

## Project Structure

```text
SF memorial 2/
|-- Client/
|   |-- src/
|   |-- public/
|   |-- package.json
|   `-- README.md
|-- server/
|   |-- Models/
|   |-- routes/
|   |-- middleware/
|   |-- server.js
|   `-- package.json
`-- README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB connection string

### 1. Clone and install dependencies

```bash
git clone <your-repository-url>
cd "SF memorial 2"
cd Client && npm install
cd ../server && npm install
```

### 2. Configure environment variables

Create a `.env` file inside `server/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_jwt_secret
```

Optionally, create a `.env` file inside `Client/` if your API runs on a custom base URL:

```env
VITE_API_BASE_URL=http://localhost:5000
```

If `VITE_API_BASE_URL` is not set, the frontend defaults to `http://localhost:5000`.

### 3. Run the application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in a second terminal:

```bash
cd Client
npm run dev
```

The frontend will usually be available at `http://localhost:5173`, and the backend will run on the port defined in `server/.env`.

## Demo Data

When the backend connects to an empty database, it automatically seeds demo records for users, teachers, students, notices, attendance, fees, exams, results, documents, homework, assignments, and timetable entries.

Sample demo credentials:

- Admin: `admin@sfm.com` / `password123`
- Principal: `principal@sfm.com` / `password123`
- Teacher: `anjali.mehta@sfm.com` / `password123`
- Student ID: `SFM26001`
- Student DOB: `2012-01-01`

For production usage, replace all demo credentials and disable or refactor the automatic seed behavior.

## Available Scripts

### Frontend

- `npm run dev` starts the Vite development server
- `npm run build` creates the production build
- `npm run preview` previews the production build locally
- `npm run lint` runs Oxlint

### Backend

- `npm run dev` starts the API with Nodemon
- `npm start` starts the API with Node.js

## API Summary

The Express server currently exposes routes for:

- `/api/auth`
- `/api/students`
- `/api/teachers`
- `/api/attendance`
- `/api/fees`
- `/api/notices`
- `/api/portal`
- `/api/teacher`
- `/api/stats`
- `/api/erp`

## Notes for Reviewers

- The frontend and backend are maintained as separate Node projects.
- The project is currently optimized for local development and demo flows.
- A root-level README was added so the repository presents professionally on GitHub instead of showing a default framework template.

## License

This repository does not currently define a license. Add one before public distribution if needed.
