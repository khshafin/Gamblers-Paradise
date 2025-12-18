import { useState } from "react";
import { Link } from "react-router-dom";
import "./login.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8000/api/forgot-password.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.ok) {
        setMessage(data.message);
        setEmail("");
        
        // For testing - show the reset link
        if (data.debug?.reset_link) {
          console.log("Reset link (for testing):", data.debug.reset_link);
          setMessage(`${data.message}\n\nCheck console for reset link (testing mode)`);
        }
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
    <div className="gp-screen">
      <aside className="gp-left">
        <h1 className="gp-brand">GAMBLERS&nbsp;&nbsp;PARADISE</h1>
      </aside>

      <main className="gp-right">
        <form className="gp-form" onSubmit={submit} autoComplete="on">
          <h2 style={{ margin: "0 0 20px 0", fontSize: "1.8rem", fontWeight: 600 }}>
            Forgot Password
          </h2>
          
          <p style={{ margin: "0 0 20px 0", fontSize: "0.95rem", color: "#333" }}>
            Enter your email address and we'll send you a link to reset your password.
          </p>

          <input
            className="gp-input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {error && (
            <div style={{ color: "#d32f2f", fontSize: "0.9rem", padding: "8px" }}>
              {error}
            </div>
          )}

          {message && (
            <div style={{ color: "#2e7d32", fontSize: "0.9rem", padding: "8px", whiteSpace: "pre-line" }}>
              {message}
            </div>
          )}

          <button className="gp-btn" type="submit" disabled={loading}>
            {loading ? "SENDING..." : "SEND LINK"}
          </button>
        </form>

        <Link className="gp-link" to="/login">Back to Login</Link>
      </main>
    </div>
  );
}