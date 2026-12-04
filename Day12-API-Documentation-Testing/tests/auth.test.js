
const request = require("supertest");

// Mock database connection
jest.mock("../config/db", () => ({
    query: jest.fn()
}));

const app = require("../server");
const pool = require("../config/db");

describe("API Tests", () => {

    // Test 1: Missing registration fields
    test("Should reject registration with missing fields", async () => {

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "",
                email: "",
                password: ""
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
    });

    // Test 2: Invalid email
    test("Should reject registration with invalid email", async () => {

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Shrutika",
                email: "invalid-email",
                password: "Test@12345"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
    });

        // Test 3: Student not found
    test("Should return 404 when student does not exist", async () => {

        // Mock database response: no student found
        pool.query.mockResolvedValueOnce({
            rows: []
        });

        const response = await request(app)
            .get("/api/students/999999");

        expect(response.statusCode).toBe(404);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Student not found");
    });

        // Test 4: Missing student fields
    test("Should reject student creation with missing required fields", async () => {

        const response = await request(app)
            .post("/api/students")
            .send({
                student_name: "",
                email: ""
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
    });
});

