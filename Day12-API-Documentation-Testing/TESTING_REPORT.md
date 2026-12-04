# Day 12 – API Testing Report

## 1. Project Details

- **Project Name:** Student Management API
- **Day:** 12
- **Technology:** Node.js, Express.js, PostgreSQL
- **Testing Tools:** Jest and Supertest

## 2. Objective

The objective of API testing is to verify that the backend APIs work correctly and handle invalid input and missing resources properly.

## 3. Testing Frameworks

- **Jest:** Used to execute automated test cases.
- **Supertest:** Used to send HTTP requests and test API responses.

## 4. Test Cases

| Test No. | Test Description | Expected Status |
|---|---|---|
| 1 | Registration with missing fields | 400 Bad Request |
| 2 | Registration with invalid email | 400 Bad Request |
| 3 | Student does not exist | 404 Not Found |
| 4 | Student creation with missing fields | 400 Bad Request |

## 5. Test Execution

Command used:

`npm test`

## 6. Expected Testing Result

All four test cases should pass successfully.

## 7. Conclusion

Automated API testing was implemented using Jest and Supertest. The tests verify input validation, error handling, and missing resource handling. This improves API reliability and makes backend services more predictable for frontend developers.