import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../index.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await api.post("/organizations/login", {
        email,
        password,
      });

      const token =
        typeof response.data === "string"
          ? response.data
          : response.data.token || response.data.accessToken;

      localStorage.setItem("token", token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>E</div>

        <h1 style={styles.title}>Welcome Back!</h1>
        <p style={styles.subtitle}>
          Sign in to manage your events
        </p>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="primary-btn" style={styles.button}>
            Sign In
          </button>
        </form>

        <p style={styles.footer}>
          Don't have an account? <Link to="/register">Create Account</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    background: "linear-gradient(135deg, #eef2ff, #f5f3ff, #e0e7ff)",
  },
  card: {
    width: "100%",
    maxWidth: "430px",
    padding: "40px",
    background: "white",
    borderRadius: "20px",
    boxShadow: "0 15px 45px rgba(79,70,229,0.12)",
  },
  logo: {
    width: "55px",
    height: "55px",
    borderRadius: "15px",
    background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    color: "white",
    display: "grid",
    placeItems: "center",
    fontSize: "28px",
    fontWeight: "800",
    marginBottom: "25px",
  },
  title: { fontSize: "28px", fontWeight: "800", marginBottom: "10px" },
  subtitle: { color: "#64748b", marginBottom: "28px" },
  button: { width: "100%", marginTop: "10px" },
  footer: { textAlign: "center", marginTop: "25px", fontSize: "14px" },
  error: { color: "#dc2626", marginBottom: "15px", fontSize: "14px" },
};

export default Login;