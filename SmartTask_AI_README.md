# SmartTask AI — Full-Stack Task Management Platform

SmartTask AI is a full-stack task management platform built to demonstrate modern web application architecture, secure authentication, REST API development, database integration, responsive UI design, and cloud deployment.

The platform allows authenticated users to create, update, complete, and delete tasks while viewing task statistics through a dashboard.

The project is structured as a separate frontend and backend application, making it easier to maintain, test, deploy, and scale.

> **Project focus:** Full-stack engineering, authentication, REST APIs, database design, frontend architecture, security, and deployment.

---

## Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Solution](#solution)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Application Workflow](#application-workflow)
- [Project Structure](#project-structure)
- [Authentication and Security](#authentication-and-security)
- [Task Management](#task-management)
- [Dashboard](#dashboard)
- [REST API](#rest-api)
- [API Reference](#api-reference)
- [Local Development](#local-development)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Testing with Postman](#testing-with-postman)
- [Deployment](#deployment)
- [Scalability](#scalability)
- [Engineering Highlights](#engineering-highlights)
- [Interview Talking Points](#interview-talking-points)
- [60-Second Interview Explanation](#60-second-interview-explanation)
- [Limitations](#limitations)
- [Future Roadmap](#future-roadmap)
- [Security Recommendations](#security-recommendations)
- [Documentation](#documentation)
- [Screenshots and Demo](#screenshots-and-demo)
- [Skills Demonstrated](#skills-demonstrated)
- [Contributing](#contributing)
- [Author](#author)
- [License](#license)

---

# Overview

SmartTask AI provides a centralized interface for managing personal tasks.

The application includes:

- User registration
- User login
- JWT-based authentication
- Protected API routes
- Task creation
- Task editing
- Task deletion
- Task completion
- Dashboard statistics
- Responsive task management UI
- REST API architecture
- MongoDB persistence

The system is divided into two independently deployable applications:

```text
+---------------------------+
|     Next.js Frontend      |
|                           |
| React + Tailwind CSS      |
| Axios + Context API       |
+-------------+-------------+
              |
              | HTTP / REST
              v
+---------------------------+
|     Express Backend       |
|                           |
| JWT Middleware            |
| Controllers              |
| Routes                    |
| Error Handling            |
+-------------+-------------+
              |
              v
+---------------------------+
|       MongoDB             |
|                           |
| Mongoose ODM              |
+---------------------------+
```

---

# Problem Statement

Task management applications need more than a simple list of tasks.

A production-oriented application must handle:

- User identity
- Authentication
- Authorization
- Persistent data
- API security
- CRUD operations
- Responsive interfaces
- Application state
- Error handling
- Deployment
- Maintainable architecture

SmartTask AI was designed as a practical implementation of these requirements using a modern JavaScript full-stack architecture.

---

# Solution

The application separates responsibilities between the frontend, backend, and database.

```text
User
 |
 v
Next.js / React
 |
 | Axios
 v
Express REST API
 |
 +---- JWT Authentication
 |
 +---- Controllers
 |
 +---- Routes
 |
 +---- Middleware
 |
 v
MongoDB
```

This separation provides a clear boundary between:

- Presentation
- Application logic
- Authentication
- Data persistence

---

# Key Features

## Authentication

- User registration
- User login
- JWT authentication
- Password hashing with bcrypt
- Protected routes
- Authentication middleware
- Persistent sessions
- Logout support

---

## Task Management

Authenticated users can:

- Create tasks
- View tasks
- Edit tasks
- Delete tasks
- Mark tasks as completed
- Track pending and active tasks

---

## Dashboard

The dashboard provides task-level statistics including:

- Total tasks
- Completed tasks
- Pending tasks
- Active tasks

These statistics provide a quick overview of the user's current workload.

---

## Responsive UI

The frontend is designed around reusable components and responsive layouts.

The documented UI includes:

- Sidebar navigation
- Responsive task table
- Modal-based task creation
- Loading states
- Empty states
- Mobile-friendly layouts
- Reusable components

---

## REST API

The backend exposes REST-style endpoints for authentication and task management.

The API follows a modular Express.js structure with:

- Routes
- Controllers
- Middleware
- Models
- Configuration
- Utility modules

---

# Technology Stack

## Frontend

| Technology | Purpose |
|---|---|
| **Next.js** | React application framework |
| **React** | Component-based UI |
| **JavaScript** | Frontend programming |
| **Tailwind CSS** | Styling and responsive UI |
| **Axios** | HTTP communication |
| **Context API** | Client-side application state |

## Backend

| Technology | Purpose |
|---|---|
| **Node.js** | JavaScript runtime |
| **Express.js** | REST API framework |
| **MongoDB** | Persistent database |
| **Mongoose** | MongoDB ODM |
| **JWT** | Authentication |
| **bcrypt** | Password hashing |

## Deployment

| Platform | Responsibility |
|---|---|
| **Vercel** | Frontend deployment |
| **Railway** | Backend deployment |

---

# System Architecture

```text
                         Client Browser
                              |
                              v
                  +-----------------------+
                  | Next.js + React       |
                  | Frontend              |
                  +-----------+-----------+
                              |
                         Axios Requests
                              |
                              v
                  +-----------------------+
                  | Express.js REST API   |
                  +-----------+-----------+
                              |
                    JWT Authentication
                              |
                              v
                  +-----------------------+
                  | Controllers / Routes  |
                  +-----------+-----------+
                              |
                              v
                  +-----------------------+
                  | Mongoose ODM          |
                  +-----------+-----------+
                              |
                              v
                  +-----------------------+
                  | MongoDB               |
                  +-----------------------+
```

---

# Application Workflow

## Authentication Flow

```text
User
 |
 v
Register / Login
 |
 v
Express Authentication Route
 |
 v
Validate Credentials
 |
 v
bcrypt Password Verification
 |
 v
Generate JWT
 |
 v
Frontend Stores Authentication State
 |
 v
Authenticated API Requests
```

---

## Task Workflow

```text
Authenticated User
        |
        v
Task Management UI
        |
        v
Axios Request
        |
        v
JWT Authentication Middleware
        |
        v
Task Controller
        |
        v
Mongoose
        |
        v
MongoDB
        |
        v
API Response
        |
        v
React UI Update
```

---

# Project Structure

The repository is organized into frontend, backend, and documentation layers:

```text
scalable-web-app-mvp/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── styles/
│   │   └── ui/
│   └── package.json
│
├── docs/
│
├── architecture-design.md
├── deployment-notes.md
├── postman_collection.json
├── .gitignore
├── LICENSE
└── README.md
```

The repository also contains documentation related to architecture, deployment, API usage, frontend integration, security, scaling, and Postman.

---

# Authentication and Security

SmartTask AI uses JWT-based authentication.

The documented security architecture includes:

```text
User Credentials
      |
      v
Authentication Endpoint
      |
      v
Password Verification
      |
      v
JWT Generation
      |
      v
Authenticated Requests
      |
      v
JWT Middleware
      |
      v
Protected Controller
```

## Password Security

Passwords are hashed using:

```text
bcrypt
```

Plain-text passwords should never be stored in the database.

---

## JWT Authentication

JSON Web Tokens are used to authenticate protected API requests.

The backend uses authentication middleware to verify requests before allowing access to protected resources.

---

## Environment Variables

Sensitive configuration values are stored outside source code using environment variables.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

# Task Management

The task management layer follows standard CRUD operations.

```text
Create
  POST /api/tasks

Read
  GET /api/tasks

Update
  PUT /api/tasks/:id

Delete
  DELETE /api/tasks/:id
```

This provides a simple and extensible REST API for task operations.

---

# Dashboard

The dashboard provides an overview of the user's tasks.

Conceptually:

```text
+----------------+
| Total Tasks    |
+----------------+

+----------------+
| Completed      |
+----------------+

+----------------+
| Pending        |
+----------------+

+----------------+
| Active         |
+----------------+
```

These metrics allow users to understand their current task workload without opening each task individually.

---

# REST API

The backend exposes REST-style endpoints.

## Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Authenticate an existing user |

---

## Tasks

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/tasks` | Retrieve tasks |
| `POST` | `/api/tasks` | Create a task |
| `PUT` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |

Protected task endpoints require valid authentication.

---

# API Reference

## Register

```http
POST /api/auth/register
```

Purpose:

```text
Create a new user account.
```

---

## Login

```http
POST /api/auth/login
```

Purpose:

```text
Authenticate the user and establish an authenticated session.
```

---

## Get Tasks

```http
GET /api/tasks
```

Purpose:

```text
Retrieve tasks associated with the authenticated user.
```

---

## Create Task

```http
POST /api/tasks
```

Purpose:

```text
Create a new task.
```

---

## Update Task

```http
PUT /api/tasks/:id
```

Purpose:

```text
Modify an existing task.
```

---

## Delete Task

```http
DELETE /api/tasks/:id
```

Purpose:

```text
Remove an existing task.
```

> Exact request and response schemas should be treated as implementation-specific and can be documented further in the repository's API documentation and Postman collection.

---

# Local Development

## Prerequisites

Install:

- Node.js
- npm
- MongoDB or access to a MongoDB deployment
- Git

A current Node.js LTS release is recommended for local development.

---

# Backend Setup

Clone the repository:

```bash
git clone https://github.com/costaspinto/scalable-web-app-mvp.git
cd scalable-web-app-mvp
```

Navigate to the backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create:

```text
.env
```

Add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the development server:

```bash
npm run dev
```

Backend:

```text
http://localhost:5000
```

---

# Frontend Setup

Open a second terminal.

From the project root:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Configure the backend API URL.

Example:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend:

```text
http://localhost:3000
```

---

# Running the Application

Two development servers are used.

### Backend

```bash
cd backend
npm run dev
```

Runs at:

```text
http://localhost:5000
```

### Frontend

```bash
cd frontend
npm run dev
```

Runs at:

```text
http://localhost:3000
```

The browser application communicates with the backend through the configured API URL.

---

# Environment Variables

## Backend

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## Frontend

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

For production, replace local values with the appropriate deployment URLs and secrets.

> Never commit `.env` files or production secrets to Git.

---

# Testing with Postman

The repository includes:

```text
postman_collection.json
```

This can be used to test the backend API independently of the frontend.

Recommended testing sequence:

```text
1. Register user
       |
       v
2. Login
       |
       v
3. Obtain authentication token
       |
       v
4. Create task
       |
       v
5. Retrieve tasks
       |
       v
6. Update task
       |
       v
7. Delete task
```

This provides a useful way to verify the REST API before testing the frontend.

---

# Deployment

The documented deployment strategy separates the frontend and backend.

```text
Frontend
   |
   v
Vercel

Backend
   |
   v
Railway

Database
   |
   v
MongoDB
```

## Frontend Deployment

The frontend is designed for deployment on Vercel.

The project repository also contains a deployed application reference:

```text
https://scalable-web-app-mvp.vercel.app/
```

## Backend Deployment

The backend is documented for Railway deployment.

The repository contains Railway-related configuration.

Example deployment command:

```bash
railway up
```

Production environment variables should be configured through the deployment platform rather than committed to the repository.

---

# Scalability

The application is designed around a modular frontend/backend separation.

The documented architecture supports future expansion through:

- Feature-based backend modules
- Separate controllers and routes
- Independent frontend and backend deployment
- REST API integration
- Horizontal scaling
- Potential microservice migration
- Cloud deployment

The architecture can evolve from:

```text
Single Backend
      |
      v
Modular Services
      |
      v
Independent Services
```

without requiring the frontend to be tightly coupled to database implementation details.

---

# Engineering Highlights

## Full-Stack Architecture

The project demonstrates complete application ownership across:

```text
Frontend
Backend
Authentication
Database
API
Deployment
Documentation
```

---

## MVC-Style Backend Organization

The backend separates responsibilities across:

```text
controllers/
models/
routes/
middleware/
config/
utils/
```

This makes the codebase easier to maintain as functionality grows.

---

## Secure Authentication

The application combines:

```text
JWT
+
bcrypt
+
Protected Routes
+
Authentication Middleware
```

to establish an authenticated API workflow.

---

## REST API Design

Task operations follow standard CRUD conventions.

This makes the backend predictable for both frontend clients and external API consumers.

---

## Database Abstraction

Mongoose provides a structured interface between the Node.js backend and MongoDB.

This keeps database operations separate from presentation-layer logic.

---

## Frontend State Management

The application uses React Context API alongside reusable components and hooks to manage shared frontend state.

---

## Independent Deployment

Frontend and backend can be deployed separately.

This allows:

- Independent releases
- Independent scaling
- Clear service boundaries
- Easier infrastructure changes

---

# Interview Talking Points

This project demonstrates practical experience with:

- Full-stack JavaScript development
- Next.js
- React
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API design
- JWT authentication
- Password hashing
- bcrypt
- Middleware
- MVC-style architecture
- CRUD operations
- React Context API
- Axios
- Tailwind CSS
- Environment configuration
- Cloud deployment
- API testing
- Postman
- Application scalability
- Frontend/backend separation

---

# 60-Second Interview Explanation

> SmartTask AI is a full-stack task management platform I built using Next.js and React on the frontend, with Node.js and Express on the backend and MongoDB for persistence. I implemented JWT-based authentication, bcrypt password hashing, protected API routes, and CRUD operations for task management. The backend follows a modular MVC-style structure with separate controllers, models, routes, and middleware. The frontend communicates with the REST API using Axios and uses React Context for shared application state. I also separated frontend and backend deployment, using Vercel for the frontend and Railway for the backend. The project demonstrates how I approach application architecture, security, maintainability, and deployment rather than just building a basic CRUD interface.

---

# Technical Design Considerations

## Why Next.js?

Next.js provides a structured React application framework with routing and production-oriented build tooling.

The project uses the Next.js App Router architecture.

---

## Why Express.js?

Express provides a lightweight and flexible framework for building REST APIs in Node.js.

It also supports middleware-based authentication and modular route/controller organization.

---

## Why MongoDB?

MongoDB provides document-oriented persistence suitable for storing user and task data.

Mongoose adds schema and model abstractions on top of MongoDB.

---

## Why JWT?

JWT provides a stateless authentication mechanism that works naturally with REST APIs.

It allows the backend to verify authenticated requests without relying on server-side session storage for every request.

---

## Why Separate Frontend and Backend?

Separating the two applications creates a clear service boundary:

```text
Frontend
   |
   | HTTP
   v
Backend
   |
   v
Database
```

This allows each layer to evolve independently.

---

# Limitations

The supplied repository documentation does not establish that the application currently contains actual AI functionality.

Although the project is named **SmartTask AI**, the documented implemented features are primarily:

- Authentication
- Task management
- Dashboard analytics
- REST APIs
- Database persistence
- Frontend/backend architecture

The README lists AI functionality such as task prioritization and AI suggestions under the **future roadmap**, which indicates those capabilities should not be presented as currently implemented unless they exist elsewhere in the codebase.

Other limitations include:

- No documented automated test suite in the supplied repository information.
- No documented role-based access control implementation.
- No documented real-time collaboration.
- No documented email notification system.
- No documented AI model integration in the current feature set.
- No documented file-attachment system.
- No documented calendar integration.

This distinction is important for an interview portfolio because it keeps the project technically accurate.

---

# Future Roadmap

The repository identifies the following potential enhancements:

## AI Features

- AI task prioritization
- AI deadline prediction
- AI productivity insights
- AI task suggestions
- OpenAI integration
- Gemini integration

## Productivity

- Calendar integration
- Email notifications
- Kanban board
- Productivity analytics

## Collaboration

- Team collaboration
- File attachments
- Real-time notifications
- Role-Based Access Control (RBAC)

---

# Security Recommendations

For production deployment, the following practices should be maintained or strengthened:

- Store secrets only in environment variables or a secret manager.
- Never commit `.env` files.
- Use HTTPS in production.
- Use strong JWT secrets.
- Implement token expiration and rotation where appropriate.
- Validate all incoming request data.
- Sanitize user-provided content where applicable.
- Restrict CORS to trusted origins.
- Apply API rate limiting.
- Use secure password hashing configuration.
- Avoid exposing database errors to clients.
- Log security events without logging passwords or tokens.
- Keep dependencies updated.
- Configure MongoDB access with least-privilege credentials.

---

# Documentation

The repository contains supporting documentation files covering:

```text
docs/
```

and additional architecture/deployment documentation:

```text
architecture-design.md
deployment-notes.md
postman_collection.json
```

These resources provide additional context for:

- API design
- Scaling architecture
- Security practices
- Frontend integration
- Deployment
- API testing

---

# Screenshots and Demo

The repository currently references a deployed frontend:

```text
https://scalable-web-app-mvp.vercel.app/
```

For a stronger GitHub portfolio presentation, add screenshots showing:

```text
docs/
└── screenshots/
    ├── login.png
    ├── register.png
    ├── dashboard.png
    ├── task-management.png
    └── mobile-view.png
```

Example:

```markdown
![SmartTask AI Dashboard](docs/screenshots/dashboard.png)
```

Recommended README order:

```text
Project Overview
       ↓
Live Demo
       ↓
Screenshots
       ↓
Features
       ↓
Architecture
       ↓
Installation
```

---

# Skills Demonstrated

```text
JavaScript
Next.js
React
Node.js
Express.js
MongoDB
Mongoose
REST API Development
JWT Authentication
bcrypt
Middleware
MVC Architecture
CRUD Operations
Axios
React Context API
Tailwind CSS
Responsive UI
API Testing
Postman
Environment Configuration
Cloud Deployment
Vercel
Railway
Software Architecture
Scalable Web Application Design
```

---

# Contributing

Contributions are welcome.

## 1. Fork the Repository

```bash
git fork https://github.com/costaspinto/scalable-web-app-mvp.git
```

Or fork it directly through GitHub.

## 2. Create a Feature Branch

```bash
git checkout -b feature/new-feature
```

## 3. Commit Changes

```bash
git commit -m "Add new feature"
```

## 4. Push the Branch

```bash
git push origin feature/new-feature
```

## 5. Open a Pull Request

Describe:

- What changed
- Why it changed
- How it was tested
- Any relevant screenshots or API examples

---

# Author

**Costas Antony Pinto**

**AI Engineer | Full-Stack AI Developer | Machine Learning Engineer**

- GitHub: https://github.com/costaspinto
- LinkedIn: https://linkedin.com/in/costaspinto

---

# License

This project is licensed under the **MIT License**.

See the repository's `LICENSE` file for the complete license text.

---

# Project Summary

SmartTask AI demonstrates a modern full-stack application architecture built around a clear separation of concerns.

```text
                    SmartTask AI
                         |
        +----------------+----------------+
        |                |                |
        v                v                v
    Frontend          Backend          Database
        |                |                |
     Next.js          Express          MongoDB
     React            Node.js          Mongoose
        |                |
     Axios         JWT + bcrypt
        |                |
        +-------- REST API --------+
                         |
                         v
                  Task Management
                         |
                         v
                     Dashboard
```

The strongest interview value of this project is its demonstration of **full-stack engineering fundamentals**: authentication, API design, database persistence, modular architecture, frontend state management, security practices, and independent cloud deployment.

For interview purposes, describe the current implementation as a **full-stack task management platform**. Treat the AI capabilities as roadmap items unless the underlying repository code confirms they are already implemented.
