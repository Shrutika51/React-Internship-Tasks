# Day 19 – Student Management System

## Project Overview

A full-stack Student Management System built using React, Node.js, Express.js and PostgreSQL. This project focuses on backend hardening, input validation, pagination, request logging, error handling and deployment preparation.

## Technologies Used

- React (Vite)
- Node.js
- Express.js
- PostgreSQL
- JavaScript
- HTML and CSS

## Features

- Add, view, update and delete student records
- Pagination (5 records per page)
- Required-field validation
- Email format validation
- Student ID validation
- Duplicate email error handling
- Parameterized SQL queries
- Request logging
- Centralized error handling
- Environment variable configuration
- CORS configuration

## Project Structure

- `client/` – React frontend
- `server/` – Express backend
- `README.md` – Project documentation
- `DEPLOYMENT.md` – Deployment instructions

## Backend Setup

1. Open the `server` folder.
2. Install dependencies:

   `npm install`

3. Create a `.env` file using `.env.example`.
4. Add your local PostgreSQL database configuration to `.env`.
5. Make sure your PostgreSQL database and students table are configured.
6. Start the backend:

   `npm run dev`

Backend URL: `http://localhost:5000`

## Frontend Setup

1. Open the `client` folder.
2. Install dependencies:

   `npm install`

3. Start the frontend:

   `npm run dev`

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students?page=1&limit=5` | Get paginated students |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Validation and Security

- Input fields are validated before database operations.
- Invalid email addresses are rejected.
- Empty student details are rejected.
- SQL queries use parameterized values.
- Sensitive environment configuration is kept in `.env`.
- Request details and response status codes are logged.

## Testing and Build

Frontend lint:

`npm run lint`

Frontend production build:

`npm run build`

Backend syntax checks:

`node --check server.js`

`node --check controllers/studentController.js`

## Environment Variables

Use `.env.example` as a template. Keep actual credentials in `.env` and never commit `.env` to GitHub.

## Conclusion

Day 19 improves the reliability and maintainability of the Student Management System through validation, logging, pagination, environment configuration, testing and deployment preparation.