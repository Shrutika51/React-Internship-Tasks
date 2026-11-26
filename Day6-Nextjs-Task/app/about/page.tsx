
export default function About() {
  return (
    <div className="about-page">
      <h1>About Student Portal</h1>

      <p className="about-intro">
        Student Portal is a simple platform designed to
        manage student information and academic activities.
      </p>

      <div className="about-card">
        <h2>Our Mission</h2>
        <p>
          Our mission is to make student management easy,
          organized and accessible.
        </p>
      </div>

      <div className="about-card">
        <h2>Our Features</h2>
        <ul>
          <li>Student Information Management</li>
          <li>Course Management</li>
          <li>Assignment Tracking</li>
          <li>Easy Navigation</li>
        </ul>
      </div>
    </div>
  );
}
