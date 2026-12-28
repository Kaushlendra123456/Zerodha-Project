import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { authRequest, saveSession, goToDashboard, wakeServer } from "../../api";
import "./AuthForm.css";

const EyeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function AuthForm({ mode }) {
  const isSignup = mode === "signup";

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [slow, setSlow] = useState(false);

  const passwordOk = form.password.length >= 6;

  useEffect(() => {
    wakeServer();
  }, []);

  useEffect(() => {
    if (!loading) {
      setSlow(false);
      return;
    }
    const timer = setTimeout(() => setSlow(true), 4000);
    return () => clearTimeout(timer);
  }, [loading]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const validate = () => {
    if (isSignup && form.name.trim().length < 2) {
      return "Please enter your full name.";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      return "Please enter a valid email address.";
    }
    if (!form.password) {
      return "Please enter your password.";
    }
    if (isSignup && !passwordOk) {
      return "Password must be at least 6 characters long.";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }

    setError("");
    setLoading(true);
    try {
      const body = isSignup
        ? { name: form.name.trim(), email: form.email.trim(), password: form.password }
        : { email: form.email.trim(), password: form.password };

      const data = await authRequest(isSignup ? "signup" : "login", body);
      saveSession(data);
      goToDashboard();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <img
          src="/media/pandey-logo.jpg"
          alt="Pandey Stock Trading Platform"
          className="auth-brand-logo"
        />
        <h2>Pandey Stock Trading Platform</h2>
        <p>
          A full-stack investing dashboard to track your portfolio, manage
          orders and understand your profit and loss at a glance.
        </p>
        <ul className="auth-features">
          <li>Interactive trading dashboard</li>
          <li>Portfolio holdings and order management</li>
          <li>Clear profit and loss analytics</li>
          <li>Secure login with JWT authentication</li>
        </ul>
      </div>

      <div className="auth-panel">
        <div className="auth-card">
          <img
            src="/media/pandey-logo.jpg"
            alt="Pandey Stock Trading Platform"
            className="auth-mobile-logo"
          />

          <h1>{isSignup ? "Create your account" : "Welcome back"}</h1>
          <p className="auth-subtitle">
            {isSignup
              ? "Sign up to start tracking your portfolio."
              : "Log in to continue to your dashboard."}
          </p>

          {error && <div className="auth-error" role="alert">{error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            {isSignup && (
              <div className="auth-field">
                <label htmlFor="name">Full name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  className="auth-input"
                  placeholder="Your full name"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                name="email"
                className="auth-input"
                placeholder="you@example.com"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="auth-field">
              <label htmlFor="password">Password</label>
              <div className="auth-password">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="auth-input"
                  placeholder={isSignup ? "Create a password" : "Enter your password"}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  value={form.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="auth-eye"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>

              {isSignup && (
                <div className={`auth-hint ${passwordOk ? "ok" : ""}`}>
                  <span>{passwordOk ? "✓" : "•"}</span>
                  <span>Use at least 6 characters</span>
                </div>
              )}
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : isSignup
                ? "Create account"
                : "Log in"}
            </button>

            {slow && (
              <p className="auth-subtitle" role="status">
                The server is waking up. This can take about a minute.
              </p>
            )}
          </form>

          <p className="auth-switch">
            {isSignup ? (
              <>
                Already have an account? <Link to="/login">Log in</Link>
              </>
            ) : (
              <>
                New to Pandey Trading? <Link to="/signup">Create an account</Link>
              </>
            )}
          </p>

          <p className="auth-disclaimer">
            Demo platform for learning purposes. No real money or real trades.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthForm;