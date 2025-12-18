import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";
import { playSound } from '../utils/SoundManager';

export default function Login() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const generateAuthToken = () => {
    return (
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15)
    );
  };

  const submit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    const authToken = generateAuthToken();

    try {
      const response = await fetch(
        "http://localhost:8000/api/login.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user: u, pass: p, auth_token: authToken }),
          credentials: "include",
        }
      );

      const data = await response.json();

      if (data.ok) {
        document.cookie = `auth_token=${authToken}; path=/; SameSite=Lax`;
        navigate("/LandingPage");
        playSound('buttonClick');
      } else {
        setErrorMsg("Username or Password is incorrect");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pk-screen">
      {/* Left Sidebar */}
      <nav className="pk-side">
        <h1 className="pk-brand">
          GAMBLERS
          <br />
          PARADISE
        </h1>
        <div className="pk-logo">♠♥♦♣</div>
        <div className="pk-welcome">Welcome Back!</div>
      </nav>

      {/* Main Content */}
      <main className="pk-main">
        <div className="pk-container pk-auth-container">
          <div className="pk-header">
            <h2 className="pk-title">Player Login</h2>
            <p className="pk-subtitle">Enter your credentials to continue</p>
          </div>

          <form className="pk-form" onSubmit={submit} autoComplete="on">
            <div className="pk-field">
              <label className="pk-label">Username</label>
              <input
                className="pk-input"
                type="text"
                placeholder="Enter your username"
                value={u}
                onChange={(e) => setU(e.target.value)}
                required
              />
            </div>

            <div className="pk-field">
              <label className="pk-label">Password</label>
              <input
                className="pk-input"
                type="password"
                placeholder="Enter your password"
                value={p}
                onChange={(e) => setP(e.target.value)}
                required
              />
            </div>

            {errorMsg && (
              <div className="pk-error">
                {errorMsg}
              </div>
            )}

            <button 
              className="pk-btn pk-primary pk-btn-full" 
              type="submit" 
              disabled={loading}
            >
              {loading ? "Logging in..." : "LOGIN"}
            </button>

            <Link
              to="/forgot-password-otp"
              className="pk-link-center"
            >
              Forgot password?
            </Link>
          </form>

          <div className="pk-divider">
            <span>New Player?</span>
          </div>

          <Link
            className="pk-btn pk-check pk-btn-full"
            to="/register"
          >
            CREATE ACCOUNT
          </Link>
        </div>
      </main>
    </div>
  );
}