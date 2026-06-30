import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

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

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/users/login",
        { email, password }
      );

      localStorage.setItem("userInfo", JSON.stringify(data));
      setMessage("Login successful! Redirecting...");

      setTimeout(() => navigate("/"), 1000);

    } catch (err) {
      // ✅ Read actual error from backend response
      const status = err?.response?.status;
      const msg = err?.response?.data?.message;

      if (status === 401 || msg?.toLowerCase().includes("password")) {
        setError("Incorrect password. Please try again.");
      } else if (status === 404 || msg?.toLowerCase().includes("not found") || msg?.toLowerCase().includes("user")) {
        setError("No account found with this email.");
      } else if (msg) {
        setError(msg); // show exact backend message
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

        <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 6px" }}>Sign In</h2>
        <p style={{ color: "#888", fontSize: 13, margin: "0 0 24px" }}>
          Enter your details to access your account.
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
              border: error && error.toLowerCase().includes("email") ? "1.5px solid #dc2626" : "1px solid #ddd",
              fontSize: 14,
              background: "#f9f9f9",
              boxSizing: "border-box",
              outline: "none",
            }}
          />

          {/* PASSWORD */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", color: "#555" }}>
              PASSWORD
            </label>
            <span style={{ fontSize: 12, color: "#888", cursor: "pointer" }}>Forgot?</span>
          </div>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
            required
            style={{
              display: "block",
              width: "100%",
              padding: "10px 14px",
              marginTop: 6,
              marginBottom: 20,
              borderRadius: 8,
              border: error && error.toLowerCase().includes("password") ? "1.5px solid #dc2626" : "1px solid #ddd",
              fontSize: 14,
              background: "#f9f9f9",
              boxSizing: "border-box",
              outline: "none",
            }}
          />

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
            {loading ? "SIGNING IN..." : "SIGN IN"}
          </button>
        </form>

        <p style={{ marginTop: 20, fontSize: 13, color: "#888" }}>
          Don't have an account?{" "}
          <span
            style={{ color: "#111", fontWeight: 700, cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Join now
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;