# Laravel Student Management System

## Project Overview
The Laravel Student Management System is a web-based application developed using Laravel and SQLite. It helps users manage student records easily.

## Technologies Used
- PHP
- Laravel 13
- SQLite Database
- HTML
- CSS
- Blade Templates

## Features
1. Add new student records.
2. View all student records.
3. Edit student details.
4. Update student information.
5. Delete student records.
6. Form validation.
7. Success messages after operations.

## Database
Database: SQLite

Table Name: students

| Column | Description |
|---|---|
| id | Student ID |
| name | Student Name |
| email | Student Email |
| course | Student Course |
| created_at | Creation Date |
| updated_at | Updated Date |

## Installation and Setup

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Install dependencies:

   `composer install`

4. Configure your `.env` file and SQLite database.
5. Run migrations:

   `php artisan migrate`

6. Start the Laravel server:

   `php artisan serve`

7. Open in your browser:

   `http://127.0.0.1:8000/students`

## Project Structure

- `app/Http/Controllers/StudentController.php` – Handles student operations.
- `app/Models/Student.php` – Student model.
- `database/migrations/` – Database table structure.
- `resources/views/students/` – Student interface.
- `routes/web.php` – Application routes.

## CRUD Operations

- Create – Add Student
- Read – View Students
- Update – Edit Student
- Delete – Remove Student

## Project Status
Completed – Day 13 Internship Task.

## Author
Student Management System – Laravel Internship Project
