import { useState } from "react";
import truthLensLogo from "./assets/truthlens-logo.png";
import "./App.css";

function Icon({ name }) {
  if (name === "mail") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 7 9-7" />
      </svg>
    );
  }

  if (name === "lock") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </svg>
    );
  }

  return null;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cardVisible, setCardVisible] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="login-page">
      <header className="topbar">
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <div className="brand" aria-label="TruthLens AI">
          <img src={truthLensLogo} alt="TruthLens AI" />
        </div>
        {menuOpen && (
          <nav className="menu" aria-label="Primary navigation">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#verify">Verify information</a>
          </nav>
        )}
      </header>

      <main className="login-stage">
        {cardVisible ? (
          <section className="login-card" aria-labelledby="login-title">
            <button
              className="close-button"
              type="button"
              aria-label="Close login"
              onClick={() => setCardVisible(false)}
            >
              <span />
              <span />
            </button>
            <h1 id="login-title">Login</h1>

            <form onSubmit={handleSubmit}>
              <label className="input-field">
                <span>Email</span>
                <input
                  type="email"
                  placeholder=" "
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
                <Icon name="mail" />
              </label>

              <label className="input-field">
                <span>Password</span>
                <input
                  type="password"
                  placeholder=" "
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <Icon name="lock" />
              </label>

              <div className="form-options">
                <label className="remember">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#forgot-password">Forgot password?</a>
              </div>

              <button className="login-button" type="submit">Login</button>
            </form>

            <p className="register-text">
              Don&apos;t have an account? <a href="#register">Register</a>
            </p>
          </section>
        ) : (
          <button className="show-login" type="button" onClick={() => setCardVisible(true)}>
            Open Login
          </button>
        )}
      </main>

      <footer>
        <p>© 2026 TruthLens AI. All rights reserved.</p>
        <div className="social-links" aria-label="Social links">
          <a href="#facebook" aria-label="Facebook">f</a>
          <a href="#twitter" aria-label="Twitter">X</a>
          <a href="#instagram" aria-label="Instagram">◎</a>
          <a href="#linkedin" aria-label="LinkedIn">in</a>
        </div>
      </footer>
    </div>
  );
}
