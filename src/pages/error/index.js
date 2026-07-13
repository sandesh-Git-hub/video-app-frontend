import "../../styles/error.scss";

export default function ErrorPage() {
  return (
    <div className="error-container">
      <h1>Connection Error</h1>
      <hr />
      <p>Sorry, there was a problem reaching our server</p>
      <p>Please try again</p>
      <button
        className="btn-retry"
        onClick={() => (window.location.href = "/")}
      >
        Retry
      </button>
    </div>
  );
}
