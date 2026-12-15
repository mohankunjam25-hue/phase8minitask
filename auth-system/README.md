# Authentication System

A full-stack authentication system built with React, Node.js, Express.js, and MongoDB.

## Overview

This project is structured as a separate frontend and backend application. The backend uses Express.js and MongoDB, with authentication-related dependencies including bcryptjs and JSON Web Token (JWT).

## Tech Stack

**Frontend**
- React
- Vite
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- dotenv
- CORS

## Project Structure

```text
auth-system/
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── server/
    ├── config/
    │   └── db.js
    ├── server.js
    └── package.json
```

## Prerequisites

- Node.js
- npm
- MongoDB connection

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/mohankunjam25-hue/phase8minitask.git
cd phase8minitask/auth-system
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

## Current Backend Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Server health check |

## Current Status

The project includes the frontend and backend structure, MongoDB connection, and authentication-related dependencies.

Registration and login API implementation is not yet documented as complete.

## Security Notes

- Keep environment variables private.
- Never commit `.env` files.
- Store passwords securely using password hashing.
- Protect private routes using authentication and authorization.

## License

This project is intended for educational and development purposes.
