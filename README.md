# Wyatt's Portfolio 2.0

A responsive, full-stack professional portfolio built with HTML, CSS, JavaScript, Node.js, Express, and MongoDB Atlas.

## Overview

Wyatt's Portfolio 2.0 showcases personal projects, technical skills, and professional experience. It includes a database-driven project gallery, a contact form, and a protected administrator dashboard.

## Features

- Responsive portfolio design
- Dynamic project listings loaded from MongoDB
- Contact form with persistent message storage
- Administrator authentication
- Protected project management dashboard
- Create, read, update, and delete project functionality
- Administrator contact-message inbox
- Server-side input validation
- Password hashing and login rate limiting
- Secure HTTP headers and session management

## Technologies

**Frontend:** HTML5, CSS3, JavaScript

**Backend:** Node.js, Express.js

**Database:** MongoDB Atlas, Mongoose

**Security:** Helmet, bcryptjs, express-session, connect-mongo, express-rate-limit

## Installation

1. Clone the repository.
2. Navigate to the project directory.
3. Install dependencies:

   `npm install`

4. Create a `.env` file in the project root using `.env.example` as a template.
5. Configure your MongoDB connection string and session secret.
6. Start the development server:

   `npm run dev`

7. Open `http://localhost:3000` in your browser.

## Environment Variables

The application uses the following environment variables:

- `PORT` — Server port.
- `NODE_ENV` — Application environment.
- `MONGODB_URI` — MongoDB Atlas connection string.
- `SESSION_SECRET` — Secret used to sign session cookies.

Never commit your actual `.env` file or expose database credentials.

## API Routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/projects` | Retrieve all projects |
| GET | `/api/projects/:id` | Retrieve one project |
| POST | `/api/projects` | Create a project (admin) |
| PUT | `/api/projects/:id` | Update a project (admin) |
| DELETE | `/api/projects/:id` | Delete a project (admin) |
| POST | `/api/contact` | Submit a contact message |
| GET | `/api/contact` | Retrieve messages (admin) |
| POST | `/api/auth/login` | Administrator login |
| GET | `/api/auth/me` | Check authentication |
| POST | `/api/auth/logout` | Administrator logout |

## Project Structure

- `public/` — Frontend HTML, CSS, JavaScript, and administrator pages.
- `routes/` — Express API routes.
- `models/` — Mongoose database models.
- `middleware/` — Authentication middleware.
- `server.js` — Express application entry point.
- `.env.example` — Environment variable template.

## Security

The application uses server-side validation, hashed administrator passwords, rate limiting on login attempts, HTTP security headers, protected API routes, and HTTP-only session cookies.

Production deployment must use HTTPS and secure environment-variable configuration.

## Author

Wyatt Dennison

Computer Science and Cybersecurity Student