
import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch student data from API
  useEffect(() => {
    const controller = new AbortController();

    fetch("https://jsonplaceholder.typicode.com/users", {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch students");
        }

        return response.json();
      })
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("Something went wrong. Please try again.");
          setLoading(false);
        }
      });

    // Cleanup function
    return () => {
      controller.abort();
    };
  }, []);

  // Search students by name
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>Student List Application</h1>

      <p>Search and view student details</p>

      {/* Search component */}
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {/* Loading state */}
      {loading && <h3>Loading students...</h3>}

      {/* Error state */}
      {!loading && error && <p>{error}</p>}

      {/* Empty state */}
      {!loading && !error && filteredStudents.length === 0 && (
        <p>No students found.</p>
      )}

      {/* Success state */}
      {!loading && !error && filteredStudents.length > 0 && (
        <StudentList students={filteredStudents} />
      )}
    </div>
  );
}

// Important: Export App component
export default App;
