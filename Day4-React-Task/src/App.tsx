
import { useState } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import StudentTable from './components/StudentTable';

interface Student {
  id: number;
  name: string;
  email: string;
}

function App() {
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: 'Rahul Sharma', email: 'rahul@gmail.com' },
    { id: 2, name: 'Priya Patil', email: 'priya@gmail.com' },
    { id: 3, name: 'Amit Verma', email: 'amit@gmail.com' },
  ]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [search, setSearch] = useState('');

  const [errors, setErrors] = useState({
    name: '',
    email: '',
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors = {
      name: '',
      email: '',
    };

    if (!name.trim()) {
      newErrors.name = 'Student name is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    setErrors(newErrors);

    if (newErrors.name || newErrors.email) {
      return;
    }

    const newStudent: Student = {
      id: students.length
        ? Math.max(...students.map((student) => student.id)) + 1
        : 1,
      name: name.trim(),
      email: email.trim(),
    };

    setStudents([...students, newStudent]);

    setName('');
    setEmail('');
    setErrors({ name: '', email: '' });
  }

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main
      style={{
        maxWidth: '900px',
        margin: '40px auto',
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1 style={{ textAlign: 'center', color: '#1e40af' }}>
        Student Management System
      </h1>

      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit} noValidate>
        <Input
          label="Student Name"
          placeholder="Enter student name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          error={errors.name}
        />

        <Input
          label="Email"
          type="email"
          placeholder="Enter student email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={errors.email}
        />

        <Button type="submit">Add Student</Button>
      </form>

      <h2 style={{ marginTop: '30px' }}>Student List</h2>

      <Input
        label="Search Students"
        placeholder="Search by name or email"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <StudentTable students={filteredStudents} />
    </main>
  );
}

export default App;