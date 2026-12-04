
# Day 11: Authentication and Authorization

## 1. Project Overview

Implemented authentication and role-based authorization using:
- Node.js
- Express.js
- PostgreSQL
- bcrypt
- JSON Web Token (JWT)

## 2. Authentication Flow

1. User registers with name, email and password.
2. Password is hashed using bcrypt.
3. User details are stored in PostgreSQL.
4. User logs in using email and password.
5. Password is verified using bcrypt.
6. Server generates a JWT token.
7. User sends the token to access protected routes.
8. Middleware verifies the token and user permissions.

## 3. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Protected profile |
| GET | /api/auth/admin | Admin-only dashboard |

## 4. Testing

| Test Case | Expected Result |
|---|---|
| Valid registration | 201 Created |
| Valid login | 200 OK |
| Invalid login | 401 Unauthorized |
| Profile without token | 401 Unauthorized |
| Profile with valid token | 200 OK |
| Student accessing admin API | 403 Forbidden |
| Admin accessing admin API | 200 OK |

## 5. Security Checklist

- Passwords are hashed using bcrypt.
- Password hashing uses 12 salt rounds.
- SQL queries use parameterized values.
- JWT protects private routes.
- JWT secret is stored in .env.
- JWT token has an expiry time.
- Invalid login returns a generic error.
- User roles are checked through middleware.
- Public registration cannot assign admin roles.
- .env is excluded from Git.

## 6. Conclusion

Successfully implemented basic authentication and
role-based authorization using Express.js,
PostgreSQL, bcrypt and JWT.
