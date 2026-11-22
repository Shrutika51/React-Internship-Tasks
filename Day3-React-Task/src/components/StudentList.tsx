
import type { Student } from "../student";

interface StudentListProps {
  students: Student[];
}

function StudentList({ students }: StudentListProps) {
  return (
    <div className="student-list">
      {students.map((student) => (
        <div className="student-card" key={student.id}>
          <h3>{student.name}</h3>
          <p>Email: {student.email}</p>
          <p>City: {student.address.city}</p>
          <p>Company: {student.company.name}</p>
        </div>
      ))}
    </div>
  );
}

export default StudentList;
