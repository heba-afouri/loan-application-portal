import { useEffect } from "react";

export default function Modal({
  isOpen,
  onClose,
  isSuccess,
  message,
  summaryData = null,
}) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        <div className={`modal-status-icon ${isSuccess ? "success" : "error"}`}>
          {isSuccess ? (
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          )}
        </div>

        <h3 className="modal-title">
          {isSuccess ? "Application Submitted!" : "Validation Error"}
        </h3>

        <p className={`modal-message ${isSuccess ? "success-text" : "error-text"}`}>
          {message}
        </p>

        {isSuccess && summaryData && (
          <div className="modal-summary">
            <h4>Application Summary</h4>
            <div className="summary-row">
              <span>Applicant:</span>
              <strong>{summaryData.name}</strong>
            </div>
            <div className="summary-row">
              <span>Phone:</span>
              <strong>{summaryData.phoneNumber}</strong>
            </div>
            <div className="summary-row">
              <span>Age:</span>
              <strong>{summaryData.age} years</strong>
            </div>
            <div className="summary-row">
              <span>Employment:</span>
              <strong>{summaryData.isEmployee ? "Employed" : "Self-employed / Other"}</strong>
            </div>
            <div className="summary-row">
              <span>Monthly Salary:</span>
              <strong>{summaryData.salary}</strong>
            </div>
          </div>
        )}

        <button
          className={`modal-action-btn ${isSuccess ? "btn-success" : "btn-error"}`}
          onClick={onClose}
        >
          {isSuccess ? "Continue" : "Try Again"}
        </button>
      </div>
    </div>
  );
}
