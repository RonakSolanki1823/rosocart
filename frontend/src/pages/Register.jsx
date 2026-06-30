import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    // Basic client-side validation
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      setLoading(false);
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      setLoading(false);
      return;
    }

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/users/register",
        { name, email, password }
      );

      localStorage.setItem("userInfo", JSON.stringify(data));
      setMessage("Account created! Redirecting...");

      setTimeout(() => navigate("/"), 1000);

    } catch (err) {
      const status = err?.response?.status;
      const msg = err?.response?.data?.message;

      if (status === 409 || msg?.toLowerCase().includes("already") || msg?.toLowerCase().includes("exists")) {
        setError("An account with this email already exists.");
      } else if (msg?.toLowerCase().includes("email")) {
        setError("Please enter a valid email address.");
      } else if (msg?.toLowerCase().includes("password")) {
        setError("Password does not meet requirements.");
      } else if (msg) {
        setError(msg);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      background: "#f5f5f5",
      fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    }}>
      <div style={{
        background: "#fff",
        padding: "36px 32px",
        width: "100%",
        maxWidth: 420,
        borderRadius: 16,
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
      }}>

        <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 6px" }}>Create Account</h2>
        <p style={{ color: "#888", fontSize: 13, margin: "0 0 24px" }}>
          Join ROSOCART — it's free and takes 30 seconds.
        </p>

        {/* ✅ SUCCESS */}
        {message && (
          <div style={{
            background: "#f0fdf4",
            border: "1px solid #bbf7d0",
            color: "#15803d",
            padding: "10px 14px",
            borderRadius: 8,
            marginBottom: 16,
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}>
            <span>✓</span> {message}
          </div>
        )}

        {/* ❌ ERROR */}
        {error && (
          <div style={{
            background: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#dc2626",
            padding: "10px 14px",
            borderRadius: 8,
            marginBottom: 16,
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}>
            <span>✕</span> {error}
          </div>
        )}

        <form onSubmit={submitHandler}>

          {/* NAME */}
          <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", color: "#555" }}>
            FULL NAME
          </label>
          <input
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(""); }}
            required
            style={{
              display: "block",
              width: "100%",
              padding: "10px 14px",
              marginTop: 6,
              marginBottom: 16,
              borderRadius: 8,
              border: error.toLowerCase().includes("name") ? "1.5px solid #dc2626" : "1px solid #ddd",
              fontSize: 14,
              background: "#f9f9f9",
              boxSizing: "border-box",
              outline: "none",
            }}
          />

          {/* EMAIL */}
          <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", color: "#555" }}>
            EMAIL ADDRESS
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            required
            style={{
              display: "block",
              width: "100%",
              padding: "10px 14px",
              marginTop: 6,
              marginBottom: 16,
              borderRadius: 8,
              border: error.toLowerCase().includes("email") || error.toLowerCase().includes("account") ? "1.5px solid #dc2626" : "1px solid #ddd",
              fontSize: 14,
              background: "#f9f9f9",
              boxSizing: "border-box",
              outline: "none",
            }}
          />

          {/* PASSWORD */}
          <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", color: "#555" }}>
            PASSWORD
          </label>
          <input
            type="password"
            placeholder="Min. 6 characters"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
            required
            style={{
              display: "block",
              width: "100%",
              padding: "10px 14px",
              marginTop: 6,
              marginBottom: 6,
              borderRadius: 8,
              border: error.toLowerCase().includes("password") ? "1.5px solid #dc2626" : "1px solid #ddd",
              fontSize: 14,
              background: "#f9f9f9",
              boxSizing: "border-box",
              outline: "none",
            }}
          />

          {/* Password strength hint */}
          <div style={{ display: "flex", gap: 4, marginBottom: 20, marginTop: 8 }}>
            {[1, 2, 3].map((level) => (
              <div key={level} style={{
                flex: 1, height: 3, borderRadius: 2,
                backgroundColor:
                  password.length === 0 ? "#e5e5e5"
                  : password.length < 4 ? (level === 1 ? "#dc2626" : "#e5e5e5")
                  : password.length < 6 ? (level <= 2 ? "#f59e0b" : "#e5e5e5")
                  : "#16a34a",
                transition: "background-color 0.2s",
              }} />
            ))}
            <span style={{
              fontSize: 11, color:
                password.length === 0 ? "#aaa"
                : password.length < 4 ? "#dc2626"
                : password.length < 6 ? "#f59e0b"
                : "#16a34a",
              marginLeft: 6, whiteSpace: "nowrap",
            }}>
              {password.length === 0 ? ""
                : password.length < 4 ? "Weak"
                : password.length < 6 ? "Fair"
                : "Strong"}
            </span>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px 0",
              background: loading ? "#555" : "#111",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.08em",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "background 0.15s",
            }}
          >
            {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
          </button>
        </form>

        <p style={{ marginTop: 20, fontSize: 13, color: "#888" }}>
          Already have an account?{" "}
          <span
            style={{ color: "#111", fontWeight: 700, cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Sign in
          </span>
        </p>

      </div>
    </div>
  );
}

export default Register;