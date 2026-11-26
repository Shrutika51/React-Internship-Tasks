
type Student = {
  id: number;
  name: string;
  course: string;
  status: string;
};

const students: Student[] = [
  { id: 1, name: "Rahul", course: "Java", status: "Active" },
  { id: 2, name: "Priya", course: "Python", status: "Active" },
  { id: 3, name: "Amit", course: "Web Development", status: "Inactive" },
  { id: 4, name: "Sneha", course: "React", status: "Active" },
  { id: 5, name: "Rohit", course: "Java", status: "Inactive" },
];

export default function Students() {
  return (
    <div className="students-page">
      <h1>Student Details</h1>

      <p className="students-intro">
        View all registered students and their course details.
      </p>

      <div className="students-table-container">
        <table className="students-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>
                  <span
                    className={
                      student.status === "Active"
                        ? "active-status"
                        : "inactive-status"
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
    </div>
  );
}
