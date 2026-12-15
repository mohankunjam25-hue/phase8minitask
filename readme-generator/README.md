# Gemini AI README Generator

A full-stack web application that generates professional README.md documentation for software projects using Google's Gemini AI.

## Overview

README Generator helps developers create structured project documentation by entering basic project information.

The application sends project details to the backend, uses Gemini AI to generate Markdown documentation, and stores generated READMEs in MongoDB.

## Features

- Generate README files using Gemini AI.
- Enter project name and description.
- Add technologies and project features.
- Provide installation instructions.
- Preview generated Markdown.
- Copy generated README content.
- Download README as a `.md` file.
- View previously generated READMEs.
- Delete saved README records.
- Update saved README records through the backend API.

## Tech Stack

**Frontend**
- React
- Vite
- Tailwind CSS
- Axios
- React Markdown

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Google Gemini API
- dotenv
- CORS

## Project Structure

```text
readme-generator/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── server/
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── readmeController.js
    ├── models/
    │   └── Readme.js
    ├── routes/
    │   └── readmeRoutes.js
    ├── services/
    │   └── geminiService.js
    ├── server.js
    └── package.json
```

## Prerequisites

- Node.js
- npm
- MongoDB
- Google Gemini API key

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/mohankunjam25-hue/phase8minitask.git
cd phase8minitask/readme-generator
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL displayed in your terminal.

## API Endpoints

Base URL: `/api/readme`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/generate` | Generate and save a README |
| GET | `/` | Get all saved READMEs |
| GET | `/:id` | Get README by ID |
| PUT | `/:id` | Update a saved README |
| DELETE | `/:id` | Delete a saved README |

## How It Works

1. Enter project details in the frontend.
2. Submit the project information.
3. The backend receives the request.
4. Gemini AI generates Markdown documentation.
5. The generated README is saved in MongoDB.
6. The frontend displays the generated preview.
7. Copy or download the README file.

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGODB_URI | MongoDB connection string |
| GEMINI_API_KEY | Gemini API key |

## Security

- Store API keys in environment variables.
- Never commit `.env` files.
- Keep database credentials private.
- Validate incoming API requests.

## License

This project is intended for educational and development purposes.
