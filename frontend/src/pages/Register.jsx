import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../index.css";

function Register() {
  const [formData, setFormData] = useState({
    organizationName: "",
    email: "",
    phone: "",
    password: "",
    description: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/organizations/register", formData);
      alert("Registration successful! Please login.");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>E</div>

        <h1 style={styles.title}>Create Account</h1>
        <p style={styles.subtitle}>Register your organization</p>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleRegister}>
          <label>Organization Name</label>
          <input name="organizationName" placeholder="Enter organization name"
            value={formData.organizationName} onChange={handleChange} required />

          <label>Email Address</label>
          <input name="email" type="email" placeholder="Enter email"
            value={formData.email} onChange={handleChange} required />

          <label>Phone Number</label>
          <input name="phone" placeholder="Enter phone number"
            value={formData.phone} onChange={handleChange} required />

          <label>Password</label>
          <input name="password" type="password" placeholder="Create password"
            value={formData.password} onChange={handleChange} required />

          <label>Description</label>
          <textarea name="description" placeholder="About your organization"
            value={formData.description} onChange={handleChange} rows="3" />

          <button type="submit" className="primary-btn" style={styles.button}>
            Create Account
          </button>
        </form>

        <p style={styles.footer}>
          Already registered? <Link to="/">Sign In</Link>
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
    padding: "25px",
    background: "linear-gradient(135deg,#eef2ff,#f5f3ff,#e0e7ff)",
  },
  card: {
    width: "100%",
    maxWidth: "480px",
    padding: "35px",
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
    marginBottom: "20px",
  },
  title: { fontSize: "28px", fontWeight: "800", marginBottom: "8px" },
  subtitle: { color: "#64748b", marginBottom: "25px" },
  button: { width: "100%", marginTop: "10px" },
  footer: { textAlign: "center", marginTop: "22px", fontSize: "14px" },
  error: { color: "#dc2626", marginBottom: "15px" },
};

export default Register;