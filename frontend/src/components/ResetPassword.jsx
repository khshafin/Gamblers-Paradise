import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import "./login.css";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const tokenFromUrl = searchParams.get("token");
    if (!tokenFromUrl) {
      setError("Invalid reset link. Token is missing.");
    } else {
      setToken(tokenFromUrl);
    }
  }, [searchParams]);

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8000/api/reset-password.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token, password, confirmPassword }),
        }
      );

      const data = await response.json();

      if (data.ok) {
        setMessage(data.message);
        setPassword("");
        setConfirmPassword("");

        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setError(data.message || "An error occurred");
      }
    } catch (err) {
      setError("Failed to connect to server");
      console.error(err);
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
        <div className="pk-welcome">Set New Password</div>
      </nav>

      {/* Main Content */}
      <main className="pk-main">
        <div className="pk-container pk-auth-container">
          <div className="pk-header">
            <h2 className="pk-title">Reset Password</h2>
            <p className="pk-subtitle">Enter your new password below</p>
          </div>

          <form className="pk-form" onSubmit={submit}>
            <div className="pk-field">
              <label className="pk-label">New Password</label>
              <input
                className="pk-input"
                type="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={!token}
              />
            </div>

            <div className="pk-field">
              <label className="pk-label">Confirm Password</label>
              <input
                className="pk-input"
                type="password"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={!token}
              />
            </div>

            {error && <div className="pk-error">{error}</div>}
            {message && <div className="pk-success">{message}</div>}

            <button
              className="pk-btn pk-primary pk-btn-full"
              type="submit"
              disabled={loading || !token}
            >
              {loading ? "RESETTING..." : "RESET PASSWORD"}
            </button>
          </form>

          <Link
            className="pk-link-center"
            to="/login"
          >
            ← Back to Login
          </Link>
        </div>
      </main>
    </div>
  );
}