
# Student Management API Documentation

## Project Information
- Project Name: Student Management API
- Technology: Node.js, Express.js, PostgreSQL
- API Documentation: Swagger UI
- API Testing: Jest and Supertest
- Base URL: http://localhost:5000

## 1. Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Get user profile |
| GET | /api/auth/admin | Access admin dashboard |

## 2. Student APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/{id} | Get student by ID |
| POST | /api/students | Create a new student |
| PUT | /api/students/{id} | Update student details |
| DELETE | /api/students/{id} | Delete a student |

## 3. Sample Request – Create Student

Endpoint: POST /api/students

Request Body:

    {
        "student_name": "Shrutika Mehare",
        "email": "shrutikatest@gmail.com"
    }

Success Status: 201 Created

## 4. HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Invalid or missing input |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 500 | Internal server error |

## 5. API Documentation URL

http://localhost:5000/api-docs

## 6. Automated Testing

Testing Framework: Jest and Supertest

Test Cases:
1. Reject registration with missing fields.
2. Reject registration with invalid email.
3. Return 404 when student does not exist.
4. Reject student creation with missing required fields.

## 7. Security

- Password-based user authentication.
- JWT token authentication.
- Role-based authorization.
- Parameterized PostgreSQL queries.
