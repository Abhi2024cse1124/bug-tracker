## Bug Tracker Application

A simple full-stack **bug tracking system** built with:

- **Backend**: Node.js, Express.js, MongoDB
- **Frontend**: React + Vite
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: Plain React + optional CSS/Tailwind

---

##  Features

- User Registration & Login (with JWT authentication)
- Roles: **Reporter** and **Admin**
- Report bugs with title, description, severity
- Filter and search bugs
- Update bug status (only by Admins or the reporter of that bug)
- Secure API with token authentication

---

##  Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/your-username/bug-tracker.git
cd bug-tracker




## Database Schema (ASCII Diagram)
users
-----
_id (ObjectId, PK)
name (string)
email (string, unique)
password (string, hashed)
role (string) -> "reporter" | "admin"
createdAt, updatedAt

bugs
----
_id (ObjectId, PK)
title (string)
description (string)
severity (string) -> "Low" | "Medium" | "High"
status (string) -> "Open" | "In Progress" | "Closed"
reporter (ObjectId -> users._id)
createdAt, updatedAt


## Deployment

Frontend: 

Backend: 


## Notes on AI Usage

AI assistance was used only for solving a difficult backend–frontend API integration issue.
