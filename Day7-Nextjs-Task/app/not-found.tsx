
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="notfound-page">
      <div className="notfound-card">
        <div className="notfound-icon">🎓</div>

        <h1>404</h1>

        <h2>Student Not Found!</h2>

        <p>
          Sorry! The student details you are looking for
          do not exist or may have been removed.
        </p>

        <Link href="/" className="notfound-button">
          ← Back to Student Portal
        </Link>
      </div>
    </main>
  );
}
