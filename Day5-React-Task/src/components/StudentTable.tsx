
import { useEffect, useState } from "react";

type Student = {
  id: number;
  name: string;
  course: string;
  status: string;
};

const studentData: Student[] = [
  { id: 1, name: "Rahul", course: "Java", status: "Active" },
  { id: 2, name: "Priya", course: "Python", status: "Active" },
  { id: 3, name: "Amit", course: "Web Development", status: "Inactive" },
  { id: 4, name: "Sneha", course: "React", status: "Active" },
  { id: 5, name: "Rohit", course: "Java", status: "Inactive" },
];

function StudentTable() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setStudents(studentData);
        setError(false);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.course.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="message">
        <h3>Loading students...</h3>
        <p>Please wait while data is loading.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-message" role="alert">
        <h3>Something went wrong!</h3>
        <p>Unable to load students. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="student-section" id="students">
      <div className="student-header">
        <h2>Student Details</h2>

        <input
          type="text"
          placeholder="Search student or course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {filteredStudents.length === 0 ? (
        <p className="message">No students found.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.course}</td>
                  <td>
                    <span
                      className={
                        student.status === "Active"
                          ? "status-active"
                          : "status-inactive"
                      }
                    >
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentTable;
