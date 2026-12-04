\# Day 18 – Full Stack Student Management System



\## Project Overview

A full-stack Student Management System built using React, Node.js, Express.js and PostgreSQL.



\## Technologies Used

\- React (Vite)

\- Node.js

\- Express.js

\- PostgreSQL

\- HTML and CSS

\- JavaScript



\## Features

\- Add new students

\- View student records

\- Update student details

\- Delete student records

\- Pagination (5 records per page)

\- Email and required-field validation

\- Duplicate email error handling

\- REST API integration

\- CORS configuration

\- Environment variable configuration



\## Project Structure

\- client – React frontend

\- server – Express backend

\- README.md – Project documentation



\## Backend Setup

1\. Open the server folder.

2\. Run `npm install`.

3\. Create a `.env` file using `.env.example`.

4\. Enter your PostgreSQL password in `.env`.

5\. Create the `day18\_students` database and `students` table.

6\. Run `npm run dev`.



Backend URL: http://localhost:5000



\## Frontend Setup

1\. Open the client folder.

2\. Run `npm install`.

3\. Run `npm run dev`.



Frontend URL: http://localhost:5173



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/students?page=1\&limit=5 | View students |

| POST | /api/students | Add student |

| PUT | /api/students/:id | Update student |

| DELETE | /api/students/:id | Delete student |



\## Conclusion

This project demonstrates full-stack integration between React, Express.js and PostgreSQL with CRUD operations, validation, pagination and error handling.

