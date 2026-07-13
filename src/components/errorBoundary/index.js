import { ErrorBoundary } from "react-error-boundary";
import "../../styles/error.scss";

function ErrorFallback({ resetErrorBoundary }) {
  return (
    <div className="error-container">
      <h1>Something went wrong</h1>
      <hr />
      <p>An unexpected error occurred.</p>
      <p>Please try again</p>
      <button className="btn-retry" onClick={resetErrorBoundary}>
        Try again
      </button>
    </div>
  );
}

export default function AppErrorBoundary({ children }) {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      {children}
    </ErrorBoundary>
  );
}
