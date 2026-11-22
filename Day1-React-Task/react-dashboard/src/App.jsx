
import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import SummaryCard from "./components/SummaryCard";

function App() {
  const [message, setMessage] = useState("Welcome to your dashboard!");

  function handleClick() {
    setMessage("You clicked the dashboard button!");
  }

  return (
    <div>
      <Header />
      <Navbar />

      {/* Home Section */}
      <main className="dashboard" id="home">
        <h2>Dashboard Overview</h2>

        <div className="cards">
          <SummaryCard title="Total Students" count="500" />
          <SummaryCard title="Total Courses" count="12" />
          <SummaryCard title="Assignments" count="25" />
          <SummaryCard title="Pending Tasks" count="8" />
        </div>

        <div className="welcome">
          <h3>{message}</h3>
          <button onClick={handleClick}>Click Me</button>
        </div>

        {/* Students Section */}
        <section className="content-section" id="students">
          <h2>Students</h2>
          <p>Total Registered Students: 500</p>
          <p>Active Students: 450</p>
          <p>Inactive Students: 50</p>
        </section>

        {/* Courses Section */}
        <section className="content-section" id="courses">
          <h2>Courses</h2>
          <p>Java Programming</p>
          <p>Python Programming</p>
          <p>Web Development</p>
          <p>Database Management System</p>
        </section>

        {/* Reports Section */}
        <section className="content-section" id="reports">
          <h2>Reports</h2>
          <p>Total Students: 500</p>
          <p>Total Courses: 12</p>
          <p>Assignments Completed: 25</p>
          <p>Pending Tasks: 8</p>
        </section>
      </main>
    </div>
  );
}

export default App;
