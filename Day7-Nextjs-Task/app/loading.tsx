
export default function Loading() {
  return (
    <main className="loading-page">
      <div className="loading-card">
        <div className="loading-spinner"></div>

        <h1>Loading Students...</h1>

        <p>
          Please wait while we fetch student information.
        </p>
      </div>
    </main>
  );
}
