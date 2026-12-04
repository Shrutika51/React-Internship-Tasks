# Day 14 - Student Marks Relationship Diagram

## Parent-Child Relationship

One Student can have many Student Marks.

One Student Mark belongs to one Student.

```text
+----------------------+
|       STUDENTS       |
+----------------------+
| id (Primary Key)     |
| name                 |
| email                |
| course               |
+----------------------+
           |
           | 1
           |
           | Has Many
           |
           | *
+----------------------+
|    STUDENT_MARKS     |
+----------------------+
| id (Primary Key)     |
| student_id (Foreign) |
| subject              |
| marks                |
+----------------------+

## Laravel Relationships

- Student Model: hasMany(StudentMark::class)
- StudentMark Model: belongsTo(Student::class)

## Foreign Key

student_marks.student_id references students.id.

## Delete Behavior

ON DELETE CASCADE
