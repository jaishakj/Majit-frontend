import "./RequestState.css";

/**
 * `error` and "empty" are rendered by completely different branches on
 * purpose — a failed request must never fall through to an empty-state
 * message, because "no results" and "we couldn't ask the server" call for
 * different user actions (browse elsewhere vs. retry).
 */
export default function RequestState({ loading, error, isEmpty, loadingView, emptyMessage = "Nothing here yet.", onRetry, children }) {
  if (loading) return loadingView ?? null;

  if (error) {
    return (
      <div className="request-state request-state--error">
        <span className="request-state-icon">!</span>
        <p>{typeof error === "string" ? error : error.message || "That request failed."}</p>
        {onRetry && (
          <button type="button" className="btn-ghost" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="request-state request-state--empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return children;
}
