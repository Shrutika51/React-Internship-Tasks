
import { useEffect, useState } from "react";
import type { Student } from "./student";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchStudents = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch students");
        }

        const data: Student[] = await response.json();
        setStudents(data);
        setError("");
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchStudents();

    return () => controller.abort();
  }, []);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Student Management Dashboard</h1>
      <p>Search and view student details.</p>

      <SearchBar search={search} setSearch={setSearch} />

      {loading && <p>Loading students...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          <h2>Total Students: {filteredStudents.length}</h2>
          {filteredStudents.length > 0 ? (
            <StudentList students={filteredStudents} />
          ) : (
            <p>No students found.</p>
          )}
        </>
      )}
    </div>
  );
}

export default App;
