# 🚀 SmartTask AI - Full-Stack Task Management Platform
<img width="1917" height="861" alt="image" src="https://github.com/user-attachments/assets/45b04782-85c9-473d-a78b-e9ea21409df0" />
<img width="732" height="632" alt="image" src="https://github.com/user-attachments/assets/9d8f9006-2635-407c-bb6a-1c09570baa86" />
<img width="851" height="362" alt="image" src="https://github.com/user-attachments/assets/22a57b2c-2eea-4b69-83f3-86030fe25be7" />

A production-ready full-stack task management platform built using **Next.js**, **React**, **Node.js**, **Express.js**, and **MongoDB**. SmartTask AI provides secure user authentication, task management, dashboard analytics, and a scalable REST API architecture designed for modern web applications.

> **Designed with scalability, security, and maintainability in mind.**

---

## 🌟 Features

### 🔐 Authentication & Security

* JWT Authentication
* User Registration & Login
* Password Hashing with bcrypt
* Protected Routes
* Secure API Middleware
* Persistent User Sessions
* Logout Support

---

### ✅ Task Management

* Create Tasks
* Edit Tasks
* Delete Tasks
* Mark Tasks as Completed
* Dashboard Statistics
* Responsive Task Table
* Modal-based Task Creation
* Real-time UI Updates

---

### 📊 Dashboard

* Total Tasks
* Completed Tasks
* Pending Tasks
* Active Tasks
* Quick Statistics Cards

---

### 🎨 Modern User Interface

* Responsive Design
* Next.js App Router
* Tailwind CSS
* Reusable UI Components
* Sidebar Navigation
* Loading States
* Empty States
* Mobile Friendly

---

### ⚙ Backend

* RESTful API
* Express.js MVC Architecture
* MongoDB Database
* Mongoose ODM
* JWT Middleware
* Modular Controllers
* Route Separation
* Error Handling

---

## 🛠 Tech Stack

### Frontend

* Next.js
* React
* JavaScript
* Tailwind CSS
* Axios
* Context API

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt

### Deployment

* Railway
* Vercel

---

# 📂 Project Structure

```text
SmartTask-AI
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── app
│   │   ├── components
│   │   ├── context
│   │   ├── hooks
│   │   ├── services
│   │   ├── styles
│   │   └── ui
│   └── package.json
│
├── docs
│   ├── api-documentation.md
│   ├── scaling-architecture.md
│   ├── security-practices.md
│   ├── frontend-integration-notes.md
│   └── postman-export-guide.md
│
├── README.md
└── LICENSE
```

---

# 🏗 System Architecture

```text
                Client Browser
                      │
                      ▼
        Next.js + React Frontend
                      │
                 Axios Requests
                      │
                      ▼
            Express.js REST API
                      │
         JWT Authentication Layer
                      │
                      ▼
              MongoDB Database
```

---

# 🚀 Getting Started

## Clone the Repository

```bash
git clone https://github.com/costaspinto/scalable-web-app-mvp.git

cd scalable-web-app-mvp
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Run the backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend

npm install
```

Create

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Run the frontend

```bash
npm run dev
```

---

# 🌐 Application

Frontend

```
http://localhost:3000
```

Backend

```
http://localhost:5000
```

---

# 📡 REST API

## Authentication

| Method | Endpoint             | Description   |
| ------ | -------------------- | ------------- |
| POST   | `/api/auth/register` | Register User |
| POST   | `/api/auth/login`    | Login User    |

---

## Tasks

| Method | Endpoint         | Description |
| ------ | ---------------- | ----------- |
| GET    | `/api/tasks`     | Get Tasks   |
| POST   | `/api/tasks`     | Create Task |
| PUT    | `/api/tasks/:id` | Update Task |
| DELETE | `/api/tasks/:id` | Delete Task |

---

# 📚 Documentation

Complete project documentation is available inside the **docs/** directory.

* API Documentation
* Frontend Integration Guide
* Security Practices
* Scaling Architecture
* Postman Collection Guide

---

# 🔒 Security Features

* JWT Authentication
* Password Encryption (bcrypt)
* Protected API Routes
* Authentication Middleware
* Environment Variables
* Secure Axios Configuration

---

# 📈 Scalability

Designed using a modular architecture that supports:

* Feature expansion
* Microservice migration
* Horizontal scaling
* Cloud deployment
* REST API integration
* Frontend/backend separation

---

# 🚀 Deployment

### Frontend

Deploy using **Vercel**

```bash
vercel
```

### Backend

Deploy using **Railway**

```bash
railway up
```

---

# 🚀 Future Roadmap

* AI Task Prioritization
* AI Deadline Prediction
* AI Productivity Insights
* Calendar Integration
* Email Notifications
* Kanban Board
* Team Collaboration
* File Attachments
* Real-Time Notifications
* Role-Based Access Control (RBAC)
* AI Task Suggestions
* OpenAI / Gemini Integration

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push the branch

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the **MIT License**.

---

# 👨‍💻 Author

**Costas Antony Pinto**

**AI Engineer | Full-Stack AI Developer | Machine Learning Engineer**

* GitHub: https://github.com/costaspinto
* LinkedIn: https://linkedin.com/in/costaspinto

---

## ⭐ Support

If you found this project helpful, consider giving it a **⭐ Star** on GitHub. It helps others discover the project and supports future development.
