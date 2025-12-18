import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { playSound } from "../utils/SoundManager";
import "./Register.css";

export default function Register() {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const isPasswordValid = (password) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_=+]).{6,}$/.test(
      password
    );
  };
//nnn
// yyy
  const isBuffaloEmail = (email) => {
    return /^[A-Za-z0-9._%+-]+@buffalo\.edu$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    // Validation
    if (!formData.email) {
      newErrors.email = "Email is required.";
    } else if (!isBuffaloEmail(formData.email)) {
      newErrors.email = "Email must be a valid @buffalo.edu address.";
    }

    if (!formData.username) newErrors.username = "Username is required.";

    if (!isPasswordValid(formData.password))
      newErrors.password =
        "Password must be at least 6 characters, include 1 uppercase, 1 lowercase, 1 number, and 1 symbol.";

    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        "http://localhost:8000/api/Register.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            username: formData.username,
            password: formData.password,
          }),
        }
      );

      const text = await response.text();
      console.log("Raw PHP response:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Server did not return valid JSON. See console log.");
      }

      if (response.ok) {
        alert(data.message || "Registered successfully!");
        navigate("/login");
      } else {
        alert(data.message || "Registration failed.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong. Check the console.");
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
        <div className="pk-welcome">Join the Game!</div>
      </nav>

      {/* Main Content */}
      <main className="pk-main">
        <div className="pk-container pk-auth-container">
          <div className="pk-header">
            <h2 className="pk-title">Create Account</h2>
            <p className="pk-subtitle">Sign up to start playing</p>
          </div>

          <form className="pk-form" onSubmit={handleSubmit}>
            <div className="pk-field">
              <label className="pk-label">Email (@buffalo.edu)</label>
              <input
                className="pk-input"
                type="email"
                name="email"
                placeholder="yourname@buffalo.edu"
                value={formData.email}
                onChange={handleChange}
                required
              />
              {errors.email && <span className="pk-error-text">{errors.email}</span>}
            </div>

            <div className="pk-field">
              <label className="pk-label">Username</label>
              <input
                className="pk-input"
                type="text"
                name="username"
                placeholder="Choose a username"
                value={formData.username}
                onChange={handleChange}
                required
              />
              {errors.username && (
                <span className="pk-error-text">{errors.username}</span>
              )}
            </div>

            <div className="pk-field">
              <label className="pk-label">Password</label>
              <input
                className="pk-input"
                type="password"
                name="password"
                placeholder="Create a strong password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              {errors.password && (
                <span className="pk-error-text">{errors.password}</span>
              )}
            </div>

            <div className="pk-field">
              <label className="pk-label">Confirm Password</label>
              <input
                className="pk-input"
                type="password"
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              {errors.confirmPassword && (
                <span className="pk-error-text">{errors.confirmPassword}</span>
              )}
            </div>

            <button
              className="pk-btn pk-primary pk-btn-full"
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "REGISTER"}
            </button>
          </form>

          <div className="pk-divider">
            <span>Already have an account?</span>
          </div>

          <button
            className="pk-btn pk-check pk-btn-full"
            onClick={() => {
              playSound("buttonClick");
              navigate("/login");
            }}
          >
            LOGIN
          </button>
        </div>
      </main>
    </div>
  );
}