
import Counter from "./components/Counter";

export default function Home() {
  return (
    <div className="home-page">
      <h1>Welcome to Student Portal</h1>

      <p className="welcome-text">
        Manage your students, courses and academic activities
        in one place.
      </p>

      <div className="home-cards">
        <div className="home-card">
          <h2>500</h2>
          <p>Total Students</p>
        </div>

        <div className="home-card">
          <h2>12</h2>
          <p>Total Courses</p>
        </div>

        <div className="home-card">
          <h2>25</h2>
          <p>Assignments</p>
        </div>
      </div>

      <h2 className="home-subtitle">
        Explore Our Student Portal
      </h2>

      <p>
        Use the navigation menu to explore student details,
        learn about our portal and contact us.
      </p>

      <Counter />

    </div>
  );
}
