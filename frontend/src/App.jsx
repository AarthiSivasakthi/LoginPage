
import { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const API = "/api/auth";

  // USERNAME VALIDATION
  const validateUsername = (name) => {
    return /^[A-Za-z]{3,30}$/.test(name);
  };

  // PASSWORD VALIDATION
  const validatePassword = (pass) => {
    const passwordPattern =
      /^(?=.*[A-Za-z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s])\S{9,12}$/;

    return passwordPattern.test(pass);
  };

  // LOGIN AND REGISTER
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const cleanUsername = username.trim();

    // Validate username
    if (!validateUsername(cleanUsername)) {
      setMessage(
        "Username must contain only letters and be 3–30 characters long."
      );
      return;
    }

    // Validate password
    if (!validatePassword(password)) {
      setMessage(
        "Password must be 9–12 characters and contain at least one letter, one number and one special symbol. Spaces are not allowed."
      );
      return;
    }

    setLoading(true);

    try {
      const endpoint = isRegister ? "register" : "login";

      const response = await fetch(`${API}/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: cleanUsername,
          password,
        }),
      });

    const responseText = await response.text();

let data;

try {
  data = JSON.parse(responseText);
} catch {
  data = {
    message: responseText || "Invalid server response."
  };
}

if (!response.ok) {
  throw new Error(data.message || "Authentication failed");
}

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      localStorage.setItem("token", data.token);

      setUser(data.user);
      setPassword("");
      setMessage(data.message || "Authentication successful!");

    } catch (error) {
      setMessage(
        error.message === "Failed to fetch"
          ? "Backend is not connected. Please start the server."
          : error.message
      );
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");

    setUser(null);
    setUsername("");
    setPassword("");
    setMessage("You have logged out successfully.");
  };

  // SWITCH BETWEEN LOGIN AND REGISTER
  const switchMode = (registerMode) => {
    setIsRegister(registerMode);
    setUsername("");
    setPassword("");
    setMessage("");
    setShowPassword(false);
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>

      {/* NAVBAR */}
      <header className="navbar">

        <a href="#" className="logo">
          <span className="logo-icon">S</span>
          Secure<span>Space</span>
        </a>

        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle theme"
        >
          {darkMode ? "☀" : "☾"}
        </button>

      </header>

      <main className="main-content">

        {/* LEFT SIDE */}
        <section className="hero-section">

          <div className="hero-content">

            <div className="eyebrow">
              <span className="live-dot"></span>
              YOUR DIGITAL SPACE, SECURED
            </div>

            <h1>
              A smarter way
              <br />
              to <span>connect.</span>
            </h1>

            <p className="hero-description">
              Experience simple, secure and seamless access.
              Sign in to your account and discover a better
              way to manage your digital world.
            </p>

            <div className="features">

              <div className="feature">
                <span className="feature-icon">✓</span>
                <div>
                  <strong>Secure Access</strong>
                  <p>Your account, protected.</p>
                </div>
              </div>

              <div className="feature">
                <span className="feature-icon">✦</span>
                <div>
                  <strong>Simple Experience</strong>
                  <p>Everything made effortless.</p>
                </div>
              </div>

              <div className="feature">
                <span className="feature-icon">↗</span>
                <div>
                  <strong>Always Connected</strong>
                  <p>Access your space anytime.</p>
                </div>
              </div>

            </div>

            <div className="hero-shapes">
              <div className="shape shape-one"></div>
              <div className="shape shape-two"></div>
              <div className="shape shape-three"></div>
            </div>

          </div>

          <div className="hero-bottom">
            <span>DESIGNED FOR YOUR DIGITAL LIFE</span>
            <span>01 — 03</span>
          </div>

        </section>

        {/* RIGHT SIDE */}
        <section className="form-section">

          <div className="login-card">

            {user ? (

              /* SUCCESS SCREEN */
              <div className="success-screen">

                <div className="success-icon">✓</div>

                <h2>You're all set!</h2>

                <p>
                  Welcome, <strong>{user.username}</strong>.
                  You have successfully signed in.
                </p>

                <div className="account-box">
                  <span>👤</span>
                  {user.username}
                </div>

                <button
                  className="primary-button"
                  onClick={handleLogout}
                >
                  Log out →
                </button>

              </div>

            ) : (

              /* LOGIN / REGISTER */
              <>

                <div className="form-heading">

                  <div className="form-symbol">
                    {isRegister ? "✦" : "↗"}
                  </div>

                  <h2>
                    {isRegister
                      ? "Create your account"
                      : "Welcome back"}
                  </h2>

                  <p>
                    {isRegister
                      ? "Join us and get started today."
                      : "Enter your details to access your account."}
                  </p>

                </div>

                {/* TABS */}
                <div className="auth-tabs">

                  <button
                    type="button"
                    className={!isRegister ? "selected" : ""}
                    onClick={() => switchMode(false)}
                  >
                    Sign In
                  </button>

                  <button
                    type="button"
                    className={isRegister ? "selected" : ""}
                    onClick={() => switchMode(true)}
                  >
                    Create Account
                  </button>

                </div>

                <form onSubmit={handleSubmit}>

                  {/* USERNAME */}
                  <div className="form-group">

                    <label htmlFor="username">
                      Username
                    </label>

                    <div className="input-box">

                      <span className="input-icon">♙</span>

                      <input
                        id="username"
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) =>
                          setUsername(e.target.value)
                        }
                        autoComplete="username"
                        minLength={3}
                        maxLength={30}
                        pattern="[A-Za-z]{3,30}"
                        title="Only letters are allowed (3–30 characters)"
                        required
                      />

                    </div>

                    {isRegister && (
                      <small className="hint">
                        Use only letters (A–Z). No numbers or symbols.
                      </small>
                    )}

                  </div>

                  {/* PASSWORD */}
                  <div className="form-group">

                    <label htmlFor="password">
                      Password
                    </label>

                    <div className="input-box">

                      <span className="input-icon">⌑</span>

                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) =>
                          setPassword(e.target.value)
                        }
                        autoComplete={
                          isRegister
                            ? "new-password"
                            : "current-password"
                        }
                        minLength={9}
                        maxLength={12}
                        required
                      />

                      <button
                        type="button"
                        className="show-password"
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>

                    </div>

                    {isRegister && (
                      <small className="hint">
                        9–12 characters: include letters, numbers
                        and at least one special symbol.
                      </small>
                    )}

                  </div>

                  {/* REMEMBER ME */}
                  {!isRegister && (

                    <div className="form-options">

                      <label>
                        <input type="checkbox" />
                        Remember me
                      </label>

                      <span className="forgot-text">
                        Forgot password?
                      </span>

                    </div>

                  )}

                  {/* MESSAGE */}
                  {message && (
                    <div
                      className="status-message"
                      role="status"
                    >
                      {message}
                    </div>
                  )}

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    className="primary-button"
                    disabled={loading}
                  >

                    {loading
                      ? "Please wait..."
                      : isRegister
                        ? "Create Account"
                        : "Sign In"}

                    <span>→</span>

                  </button>

                </form>

                <div className="divider">
                  <span>SECURE AUTHENTICATION</span>
                </div>

                {/* SWITCH */}
                <p className="switch-text">

                  {isRegister
                    ? "Already have an account?"
                    : "New to SecureSpace?"}

                  <button
                    type="button"
                    onClick={() => switchMode(!isRegister)}
                  >
                    {isRegister
                      ? "Sign in"
                      : "Create account"}
                  </button>

                </p>

              </>

            )}

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">

        <span>
          © 2026 SecureSpace. All rights reserved.
        </span>

        <span>
          Privacy · Security · Simplicity
        </span>

      </footer>

    </div>
  );
}

export default App;
