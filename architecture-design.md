# System Architecture & Design

## High-Level Architecture
Client (Next.js) → REST API (Express) → MongoDB Atlas (Cloud Database)

## Component Diagram
- Authentication module with JWT & bcrypt
- Task controller with CRUD endpoints
- Service layer and Axios client-side abstractions
- Global Auth Context & Protect Routing

## Workflow
1. User registers/login → API returns JWT
2. Token saved to localStorage
3. Dashboard loads tasks from /api/tasks
4. CRUD operations update MongoDB
5. UI updates immediately

## Data Models
### User
- name
- email
- password (hashed)

### Task
- title
- description
- status
- createdBy (user ref)

## Future Scaling
- Docker containerization
- Redis cache
- Microservices split (Auth / Tasks)
- Kafka event streaming
- Cloud Load Balancers
