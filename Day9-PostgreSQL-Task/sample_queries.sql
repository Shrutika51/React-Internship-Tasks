
-- Day 9: PostgreSQL Sample Queries

-- 1. Display all students
SELECT * FROM students;

-- 2. Display all courses
SELECT * FROM courses;

-- 3. Display all enrollments
SELECT * FROM enrollments;

-- 4. Student list with course names (JOIN)
SELECT
    s.student_id,
    s.student_name,
    c.course_name,
    e.status
FROM enrollments e
INNER JOIN students s
    ON e.student_id = s.student_id
INNER JOIN courses c
    ON e.course_id = c.course_id;

-- 5. Student detail
SELECT
    s.student_name,
    s.email,
    s.phone,
    s.city,
    c.course_name,
    c.duration,
    c.fees
FROM students s
INNER JOIN enrollments e
    ON s.student_id = e.student_id
INNER JOIN courses c
    ON e.course_id = c.course_id
WHERE s.student_id = 1;

-- 6. Course summary
SELECT
    c.course_name,
    COUNT(e.student_id) AS total_students,
    SUM(c.fees) AS total_fees
FROM courses c
LEFT JOIN enrollments e
    ON c.course_id = e.course_id
GROUP BY c.course_name
ORDER BY c.course_name;

-- 7. Search students by city
SELECT *
FROM students
WHERE city = 'Pune';

-- 8. Count total students
SELECT COUNT(*) AS total_students
FROM students;
