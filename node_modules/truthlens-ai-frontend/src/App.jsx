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
  const [page, setPage] = useState("home");
  const [view, setView] = useState("login");
  const [homeTab, setHomeTab] = useState("url");
  const [theme, setTheme] = useState("dark");
  const [analysisMode, setAnalysisMode] = useState("url");
  const [analysisLanguage, setAnalysisLanguage] = useState("auto");
  const [analysisText, setAnalysisText] = useState("");
  const [analysisUrl, setAnalysisUrl] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (view === "login" || view === "register") {
      openPage("home");
    }
  };

  const openView = (nextView) => {
    setView(nextView);
    setCardVisible(true);
    setPage("auth");
  };

  const openPage = (nextPage) => {
    setPage(nextPage);
    setMenuOpen(false);
  };

  const titles = {
    login: "Login",
    register: "Create Account",
    recovery: "Password Recovery",
  };

  return (
    <div className={`login-page ${theme}-theme`}>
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
        {(page === "home" || page === "about" || page === "analysis") && (
          <div className="topbar-actions">
            <button
              className="theme-control"
              type="button"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
            >
              {theme === "dark" ? "☼" : "☾"}
            </button>
            <button className="header-login" type="button" onClick={() => openView("login")}>Login</button>
          </div>
        )}
        {menuOpen && (
          <nav className="menu" aria-label="Primary navigation">
            <button type="button" onClick={() => openPage("home")}>Home</button>
            <button type="button" onClick={() => openPage("about")}>About</button>
            <button type="button" onClick={() => openPage("analysis")}>Content Analysis</button>
            <button type="button" onClick={() => openView("login")}>Verify information</button>
          </nav>
        )}
      </header>

      {page === "home" ? (
        <main className="home-page">
          <section className="reference-hero">
            <div className="reference-badge">◎ &nbsp; AI-Powered Truth Verification</div>
            <h1>Verify the <em>truth</em> before you<br />believe it.</h1>
            <p>
              TruthLens AI uses advanced AI to detect fake news, bias, and misinformation.
              Submit a URL, text, or image to start.
            </p>

            <div className="verification-panel">
              <div className="verification-tabs" role="tablist">
                <button className={homeTab === "url" ? "active" : ""} type="button" onClick={() => setHomeTab("url")}>⌁ &nbsp; URL</button>
                <button className={homeTab === "text" ? "active" : ""} type="button" onClick={() => setHomeTab("text")}>▤ &nbsp; Text</button>
                <button className={homeTab === "image" ? "active" : ""} type="button" onClick={() => setHomeTab("image")}>▧ &nbsp; Image</button>
              </div>
              <div className="verification-content">
                {homeTab === "url" && (
                  <>
                    <label htmlFor="news-url">⌕ &nbsp; Paste a news article or social media link</label>
                    <div className="verify-row">
                      <input id="news-url" type="url" placeholder="https://example.com/news-article" />
                      <button type="button" onClick={() => openView("login")}>Verify</button>
                    </div>
                  </>
                )}
                {homeTab === "text" && (
                  <>
                    <label htmlFor="news-text">⌕ &nbsp; Paste text for analysis</label>
                    <div className="verify-row">
                      <textarea id="news-text" placeholder="Paste text here..." />
                      <button type="button" onClick={() => openView("login")}>Verify</button>
                    </div>
                  </>
                )}
                {homeTab === "image" && (
                  <>
                    <label htmlFor="news-image">Upload an image or screenshot</label>
                    <div className="verify-row image-row">
                      <input id="news-image" type="file" accept="image/*" />
                      <button type="button" onClick={() => openView("login")}>Verify</button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>

          <section className="reference-features">
            <article>
              <span className="feature-icon teal">✓</span>
              <h2>Global Source Analysis</h2>
              <p>Cross-reference claims with verified news sources and reputable publications.</p>
            </article>
            <article>
              <span className="feature-icon amber">△</span>
              <h2>Bias &amp; Sentiment Check</h2>
              <p>Identify political bias, clickbait, and emotional manipulation techniques.</p>
            </article>
            <article>
              <span className="feature-icon blue">ⓘ</span>
              <h2>Screenshot OCR</h2>
              <p>Upload an image or message screenshot and extract and verify its text.</p>
            </article>
          </section>
        </main>
      ) : page === "about" ? (
        <main className="about-page">
          <section className="about-hero">
            <div className="reference-badge">◎ &nbsp; ABOUT TRUTHLENS AI</div>
            <h1>Information should be<br /><em>understood</em>, not blindly trusted.</h1>
            <p>
              TruthLens AI is an intelligent misinformation analysis platform built to help
              people evaluate online claims with AI-assisted insight, evidence, and clear explanations.
            </p>
          </section>

          <section className="about-content">
            <article className="about-introduction">
              <p className="about-label">OUR PURPOSE</p>
              <h2>A clearer view of digital information</h2>
              <p>
                Online information travels faster than ever, while fake news, misleading context,
                and manipulated claims can make it difficult to decide what to believe. TruthLens AI
                brings text and URL analysis, source comparison, and explainable results into one
                accessible platform for Sinhala and English information.
              </p>
              <p>
                Our goal is not to replace professional fact-checkers or present AI output as legal
                or absolute truth. The platform supports informed decisions by showing relevant
                evidence and explaining factors behind each assessment.
              </p>
            </article>

            <div className="about-card-grid">
              <article>
                <span>01</span>
                <h3>How we help</h3>
                <p>Analyze submitted text or news URLs and identify suspicious patterns or misleading context.</p>
              </article>
              <article>
                <span>02</span>
                <h3>Evidence matters</h3>
                <p>Compare claims with available supporting and contradicting sources rather than relying on a domain name alone.</p>
              </article>
              <article>
                <span>03</span>
                <h3>Results explained</h3>
                <p>Present confidence indicators, important text, source links, and explainable AI reasoning.</p>
              </article>
            </div>

            <div className="about-principles">
              <p className="about-label">OUR PRINCIPLES</p>
              <h2>Responsible, transparent verification</h2>
              <div>
                <span>Multilingual</span>
                <span>Evidence-led</span>
                <span>Explainable</span>
                <span>Privacy-aware</span>
              </div>
            </div>
          </section>
        </main>
      ) : page === "analysis" ? (
        <main className="analysis-page">
          <section className="analysis-hero">
            <div className="reference-badge">◎ &nbsp; TRUTHLENS ANALYSIS</div>
            <h1>Analyze your <em>information</em></h1>
            <p>Submit text or a news URL to begin an AI-assisted reliability analysis.</p>

            <div className="analysis-panel">
              <div className="analysis-tabs" role="tablist">
                <button
                  className={analysisMode === "url" ? "active" : ""}
                  type="button"
                  onClick={() => setAnalysisMode("url")}
                >
                  ⌁ &nbsp; News URL
                </button>
                <button
                  className={analysisMode === "text" ? "active" : ""}
                  type="button"
                  onClick={() => setAnalysisMode("text")}
                >
                  ▤ &nbsp; Text
                </button>
              </div>

              <form className="analysis-form" onSubmit={(event) => event.preventDefault()}>
                {analysisMode === "url" ? (
                  <label>
                    <span>Enter news article URL to analyze</span>
                    <input
                      type="url"
                      value={analysisUrl}
                      onChange={(event) => setAnalysisUrl(event.target.value)}
                      placeholder="https://example.com/news-article"
                      required
                    />
                  </label>
                ) : (
                  <label>
                    <span>Enter text content to analyze</span>
                    <textarea
                      value={analysisText}
                      onChange={(event) => setAnalysisText(event.target.value)}
                      placeholder="Paste the information you want to verify..."
                      required
                    />
                  </label>
                )}

                <label className="language-field">
                  <span>Language</span>
                  <select
                    value={analysisLanguage}
                    onChange={(event) => setAnalysisLanguage(event.target.value)}
                  >
                    <option value="auto">Auto Detect</option>
                    <option value="en">English</option>
                    <option value="si">Sinhala</option>
                  </select>
                </label>

                <button className="analyze-button" type="submit">🔍 &nbsp; Analyze Article</button>
              </form>
            </div>
          </section>
        </main>
      ) : (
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
      )}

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
