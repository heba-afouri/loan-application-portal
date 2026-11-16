import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

export default function Navbar() {
  const user = useContext(UserContext);

  const initials = user.name
    ? user.name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U";

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <div className="brand-icon">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <line x1="2" y1="10" x2="22" y2="10" />
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-title">LoanFlow</span>
            <span className="brand-badge">React 19 &bull; Context API</span>
          </div>
        </div>

        <div className="navbar-user">
          <div className="user-avatar">{initials}</div>
          <div className="user-details">
            <span className="user-name">{user.name || "Guest Applicant"}</span>
            <span className="user-role">
              <span className="status-dot"></span>
              {user.role || "Applicant"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
