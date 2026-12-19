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

  if (name === "user") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    );
  }

  return null;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cardVisible, setCardVisible] = useState(true);
  const [view, setView] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const openView = (nextView) => {
    setView(nextView);
    setCardVisible(true);
  };

  const titles = {
    login: "Login",
    register: "Create Account",
    recovery: "Password Recovery",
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
          <section className={`login-card ${view}-card`} aria-labelledby="login-title">
            <button
              className="close-button"
              type="button"
              aria-label="Close login"
              onClick={() => setCardVisible(false)}
            >
              <span />
              <span />
            </button>
            <h1 id="login-title">{titles[view]}</h1>

            {view === "recovery" && (
              <p className="card-description">
                Enter your account email and we&apos;ll send password reset instructions.
              </p>
            )}

            <form onSubmit={handleSubmit}>
              {view === "register" && (
                <label className="input-field">
                  <span>Full Name</span>
                  <input
                    type="text"
                    placeholder=" "
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                  <Icon name="user" />
                </label>
              )}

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

              {view !== "recovery" && (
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
              )}

              {view === "register" && (
                <label className="input-field">
                  <span>Confirm Password</span>
                  <input
                    type="password"
                    placeholder=" "
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    required
                  />
                  <Icon name="lock" />
                </label>
              )}

              {view === "login" && (
                <div className="form-options">
                  <label className="remember">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>
                  <button className="text-button" type="button" onClick={() => openView("recovery")}>
                    Forgot password?
                  </button>
                </div>
              )}

              <button className="login-button" type="submit">
                {view === "login" && "Login"}
                {view === "register" && "Create Account"}
                {view === "recovery" && "Send Reset Link"}
              </button>
            </form>

            {view === "login" && (
              <p className="register-text">
                Don&apos;t have an account?{" "}
                <button className="text-link" type="button" onClick={() => openView("register")}>
                  Register
                </button>
              </p>
            )}

            {view !== "login" && (
              <p className="register-text">
                <button className="text-link" type="button" onClick={() => openView("login")}>
                  Back to Login
                </button>
              </p>
            )}
          </section>
        ) : (
          <button className="show-login" type="button" onClick={() => openView("login")}>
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
