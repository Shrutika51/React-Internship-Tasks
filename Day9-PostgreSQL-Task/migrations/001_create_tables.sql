
-- Migration 001: Create Student Management Tables

-- 1. Create Students Table
CREATE TABLE students (
    student_id SERIAL PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15),
    city VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Create Courses Table
CREATE TABLE courses (
    course_id SERIAL PRIMARY KEY,
    course_name VARCHAR(100) UNIQUE NOT NULL,
    duration VARCHAR(50) NOT NULL,
    fees NUMERIC(10, 2) NOT NULL,
    CONSTRAINT check_course_fees CHECK (fees > 0)
);

-- 3. Create Enrollments Table
CREATE TABLE enrollments (
    enrollment_id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL,
    course_id INTEGER NOT NULL,
    enrollment_date DATE DEFAULT CURRENT_DATE,
    status VARCHAR(20) DEFAULT 'Active',

    CONSTRAINT fk_student
        FOREIGN KEY (student_id)
        REFERENCES students(student_id),

    CONSTRAINT fk_course
        FOREIGN KEY (course_id)
        REFERENCES courses(course_id),

    CONSTRAINT unique_student_course
        UNIQUE (student_id, course_id),

    CONSTRAINT check_enrollment_status
        CHECK (status IN ('Active', 'Completed', 'Cancelled'))
);

-- 4. Create Indexes
CREATE INDEX idx_students_city
ON students(city);

CREATE INDEX idx_enrollments_student_id
ON enrollments(student_id);
