import { useCallback, useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000/api/students';

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalStudents, setTotalStudents] = useState(0);
  
const fetchStudents = useCallback(async () => {
  try {
    const response = await fetch(`${API_URL}?page=${page}&limit=5`);
    if (!response.ok) throw new Error('Failed to fetch students');

    const data = await response.json();

    setStudents(data.students);
    setTotalPages(Math.max(data.totalPages, 1));
    setTotalStudents(data.totalStudents);
  } catch (err) {
    setError(err.message);
  }
}, [page]);

  useEffect(() => {
  fetchStudents();
}, [fetchStudents]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const response = await fetch(
        editId ? `${API_URL}/${editId}` : API_URL,
        {
          method: editId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, course })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Operation failed');
      }

      setMessage(editId ? 'Student updated successfully!' : 'Student added successfully!');

      setName('');
      setEmail('');
      setCourse('');
      setEditId(null);

      if (!editId) {
        setPage(1);
        if (page === 1) await fetchStudents();
      } else {
        await fetchStudents();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
    setMessage('');
    setError('');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Delete failed');

      setMessage('Student deleted successfully!');

      if (students.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        await fetchStudents();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setName('');
    setEmail('');
    setCourse('');
  };

  return (
    <div className="container">
      <header>
        <h1>Student Management System</h1>
        <p>Day 18 - Full Stack Integration</p>
      </header>

      <section className="form-section">
        <h2>{editId ? 'Update Student' : 'Add New Student'}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Please wait...' : editId ? 'Update Student' : 'Add Student'}
          </button>

          {editId && (
            <button type="button" className="cancel" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </form>

        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
      </section>

      <section className="table-section">
        <h2>Student Records ({totalStudents})</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="5">No students found. Add a student above.</td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>
                    <td>
                      <button onClick={() => handleEdit(student)}>Edit</button>
                      <button
                        className="delete"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
          >
            Previous
          </button>

          <span>Page {page} of {totalPages}</span>

          <button
            onClick={() => setPage(page + 1)}
            disabled={page >= totalPages}
          >
            Next
          </button>
        </div>
      </section>
    </div>
  );
}

export default App;