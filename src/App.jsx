import { useState } from "react";
import { UserContext } from "./contexts/UserContext";
import Navbar from "./components/Navbar";
import LoanForm from "./components/LoanForm";
import "./App.css";

function App() {
  const [currentUser] = useState({
    name: "Heba Hesham",
    email: "heba.hesham@example.com",
    role: "Verified Applicant",
  });

  return (
    <UserContext.Provider value={currentUser}>
      <div className="app-container">
        <Navbar />

        <main className="main-content">
          <section className="hero-section">
            <div className="hero-pill">
              <span className="hero-pill-indicator"></span>
              Fast &bull; Transparent &bull; Secure
            </div>
            <h1 className="hero-headline">
              Smart Loan Applications, <br />
              <span className="gradient-text">Streamlined & Verified.</span>
            </h1>
            <p className="hero-description">
              Experience seamless financing with our interactive loan request portal.
              Built using React 19, modular components, and React Context API.
            </p>
          </section>

          <LoanForm />

          <section className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Instant Validation</h3>
              <p>Real-time field checks ensure error-free submissions every time.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>State Architecture</h3>
              <p>Scalable global state management using React Context API.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Responsive Design</h3>
              <p>Optimized UX crafted smoothly for mobile, tablet, and desktop.</p>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="footer-content">
            <p>&copy; {new Date().getFullYear()} LoanFlow Portal &bull; Developed by Heba Hesham</p>
            <div className="footer-tags">
              <span>React 19</span>
              <span>&bull;</span>
              <span>Vite</span>
              <span>&bull;</span>
              <span>Context API</span>
              <span>&bull;</span>
              <span>Modern CSS</span>
            </div>
          </div>
        </footer>
      </div>
    </UserContext.Provider>
  );
}

export default App;
