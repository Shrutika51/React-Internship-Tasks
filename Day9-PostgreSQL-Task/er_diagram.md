
# Student Management System - ER Diagram

```mermaid
erDiagram
    STUDENTS ||--o{ ENROLLMENTS : has
    COURSES ||--o{ ENROLLMENTS : includes

    STUDENTS {
        int student_id PK
        varchar student_name
        varchar email
        varchar phone
        varchar city
        timestamp created_at
    }

    COURSES {
        int course_id PK
        varchar course_name
        varchar duration
        numeric fees
    }

    ENROLLMENTS {
        int enrollment_id PK
        int student_id FK
        int course_id FK
        date enrollment_date
        varchar status
    }
```
