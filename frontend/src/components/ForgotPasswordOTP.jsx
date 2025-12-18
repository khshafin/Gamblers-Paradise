import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

export default function ForgotPasswordOTP() {
  const [step, setStep] = useState(1); // 1 = email, 2 = OTP + password
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const sendOTP = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8000/api/forgot-password-otp.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (data.ok) {
        setMessage(data.message);
        setStep(2);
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

  const resetPassword = async (e) => {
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
        "http://localhost:8000/api/verify-otp-reset.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, otp, password, confirmPassword }),
        }
      );

      const data = await response.json();

      if (data.ok) {
        setMessage(data.message);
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
        <div className="pk-welcome">Password Recovery</div>
      </nav>

      {/* Main Content */}
      <main className="pk-main">
        <div className="pk-container pk-auth-container">
          {step === 1 ? (
            // Step 1: Enter Email
            <>
              <div className="pk-header">
                <h2 className="pk-title">Forgot Password</h2>
                <p className="pk-subtitle">
                  Enter your email to receive a 6-digit OTP
                </p>
              </div>

              <form className="pk-form" onSubmit={sendOTP}>
                <div className="pk-field">
                  <label className="pk-label">Email Address</label>
                  <input
                    className="pk-input"
                    type="email"
                    placeholder="yourname@buffalo.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {error && <div className="pk-error">{error}</div>}
                {message && <div className="pk-success">{message}</div>}

                <button
                  className="pk-btn pk-primary pk-btn-full"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "SENDING..." : "SEND OTP"}
                </button>
              </form>

              <Link
                className="pk-link-center"
                to="/login"
              >
                ← Back to Login
              </Link>
            </>
          ) : (
            // Step 2: Enter OTP and New Password
            <>
              <div className="pk-header">
                <h2 className="pk-title">Reset Password</h2>
                <p className="pk-subtitle">
                  Enter the 6-digit OTP sent to {email}
                </p>
              </div>

              <form className="pk-form" onSubmit={resetPassword}>
                <div className="pk-field">
                  <label className="pk-label">6-Digit OTP</label>
                  <input
                    className="pk-input pk-input-otp"
                    type="text"
                    placeholder="000000"
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    maxLength={6}
                    required
                    style={{ textAlign: "center", fontSize: "28px", letterSpacing: "0.5rem", fontWeight: "900" }}
                  />
                </div>

                <div className="pk-field">
                  <label className="pk-label">New Password</label>
                  <input
                    className="pk-input"
                    type="password"
                    placeholder="Enter new password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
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
                  />
                </div>

                {error && <div className="pk-error">{error}</div>}
                {message && <div className="pk-success">{message}</div>}

                <button
                  className="pk-btn pk-primary pk-btn-full"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "RESETTING..." : "RESET PASSWORD"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setOtp("");
                    setPassword("");
                    setConfirmPassword("");
                    setError("");
                    setMessage("");
                  }}
                  className="pk-btn pk-check pk-btn-full"
                  style={{ marginTop: "10px" }}
                >
                  RESEND OTP
                </button>
              </form>

              <Link
                className="pk-link-center"
                to="/login"
              >
                ← Back to Login
              </Link>
            </>
          )}
        </div>
      </main>
    </div>
  );
}