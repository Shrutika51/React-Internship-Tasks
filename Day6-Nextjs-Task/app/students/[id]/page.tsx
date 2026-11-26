
import Link from "next/link";
export const instant = false;
type Student = {
  id: number;
  name: string;
  course: string;
  email: string;
};

const students: Student[] = [
  {
    id: 1,
    name: "Rahul",
    course: "Java",
    email: "rahul@example.com",
  },
  {
    id: 2,
    name: "Priya",
    course: "Python",
    email: "priya@example.com",
  },
  {
    id: 3,
    name: "Amit",
    course: "Web Development",
    email: "amit@example.com",
  },
];

export default async function StudentDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const student = students.find(
    (item) => item.id === Number(id)
  );

  if (!student) {
    return <h1>Student not found!</h1>;
  }

  return (
    <div className="student-details">
      <h1>Student Profile</h1>

      <div className="profile-card">
        <h2>{student.name}</h2>
        <p><strong>Student ID:</strong> {student.id}</p>
        <p><strong>Course:</strong> {student.course}</p>
        <p><strong>Email:</strong> {student.email}</p>
      </div>

     <Link href="/students" className="back-link">
  Back to Students
</Link>
    </div>
  );
}