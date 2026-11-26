
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="error-page">
      <div className="error-card">
        <div className="error-icon">⚠️</div>

        <h1>Oops! Something went wrong</h1>

        <p className="error-description">
          We could not load the student data.
          Please check your connection and try again.
        </p>

        <p className="error-message">
          {error.message}
        </p>

        <button
          onClick={() => reset()}
          className="error-button"
        >
          ↻ Try Again
        </button>
      </div>
    </main>
  );
}
