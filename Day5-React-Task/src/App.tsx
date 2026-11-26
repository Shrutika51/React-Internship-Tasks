
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import StudentTable from "./components/StudentTable";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main className="dashboard" id="home">
        <h1>Student Dashboard</h1>
        <p>Welcome back, Shrutika!</p>

        <section className="stats">
          <StatCard title="Total Students" value={500} />
          <StatCard title="Courses" value={12} />
          <StatCard title="Assignments" value={25} />
          <StatCard title="Pending Tasks" value={8} />
        </section>

        <StudentTable />
      </main>
    </>
  );
}

export default App;
