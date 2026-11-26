
import Link from "next/link";

type Student = {
  id: number;
  name: string;
  email: string;
  address: {
    city: string;
  };
};

async function getStudents(): Promise<Student[]> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    { next: { revalidate: 60 } }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }

  return response.json();
}

export default async function Home() {
  const students = await getStudents();

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="header-label">WELCOME TO</p>
          <h1>Student Portal</h1>
          <p className="header-description">
            Manage and explore student information in one place.
          </p>
        </div>

        <div className="header-icon">🎓</div>
      </header>

      <section className="stats-card">
        <div className="stats-icon">👨‍🎓</div>
        <div>
          <p className="stats-label">TOTAL STUDENTS</p>
          <h2>{students.length}</h2>
          <p className="stats-description">Registered students</p>
        </div>
      </section>

      <section className="student-section">
        <div className="section-heading">
          <div>
            <h2>Student List</h2>
            <p>View all registered students and their details.</p>
          </div>
          <span className="student-count">
            {students.length} Students
          </span>
        </div>

        {students.length === 0 ? (
          <div className="empty-state">
            <span>📚</span>
            <h3>No students available</h3>
            <p>There are currently no registered students.</p>
          </div>
        ) : (
          <div className="student-grid">
            {students.map((student) => (
              <article className="student-card" key={student.id}>
                <div className="student-card-top">
                  <div className="student-avatar">
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="student-id">
                    ID: {student.id}
                  </span>
                </div>

                <h3>{student.name}</h3>

                <div className="student-info">
                  <p>
                    <span>✉</span>
                    {student.email}
                  </p>
                  <p>
                    <span>📍</span>
                    {student.address.city}
                  </p>
                </div>

                <Link
                  href={`/students/${student.id}`}
                  className="view-button"
                >
                  View Details <span>→</span>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="dashboard-footer">
        © 2026 Student Portal. All rights reserved.
      </footer>
    </main>
  );
}
