# Day 14 - API Response Sample

## Endpoint

GET /api/student-marks

## Success Status

HTTP 200 OK

## Sample JSON Response

{
  "success": true,
  "message": "Student marks retrieved successfully",
  "data": [
    {
      "id": 7,
      "student_id": 4,
      "subject": "Advance java",
      "marks": 80,
      "student": {
        "id": 4,
        "name": "Achal Mehta",
        "email": "achal@gmail.com",
        "course": "Java"
      }
    }
  ]
}

## Description

- success: API request status.
- message: Response information.
- data: Student marks records.
- student: Related student details.

## HTTP Status

200 OK - Request successful.