import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function CreateEvent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    startDate: "",
    endDate: "",
    capacity: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      setError("End date must be after start date.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/events", {
        ...formData,
        capacity: Number(formData.capacity),
      });

      alert("Event created successfully!");
      navigate("/events");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create event.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <Link to="/dashboard" style={styles.back}>← Back to Dashboard</Link>
        <h1 style={styles.title}>Create New Event</h1>
        <p style={styles.subtitle}>Fill in the details to organize your next event.</p>
      </div>

      <form onSubmit={handleSubmit} style={styles.card}>
        <h3 style={styles.sectionTitle}>Event Information</h3>

        <label>Event Title *</label>
        <input
          name="title"
          placeholder="e.g. Java Developer Meetup"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Event Description</label>
        <textarea
          name="description"
          placeholder="Tell participants about your event..."
          value={formData.description}
          onChange={handleChange}
          rows="4"
        />

        <label>Event Location *</label>
        <input
          name="location"
          placeholder="Enter event venue or address"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <h3 style={styles.sectionTitle}>Date & Capacity</h3>

        <div style={styles.grid}>
          <div>
            <label>Start Date & Time *</label>
            <input
              type="datetime-local"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>End Date & Time *</label>
            <input
              type="datetime-local"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <label>Maximum Participants *</label>
        <input
          type="number"
          name="capacity"
          placeholder="Enter maximum capacity"
          min="1"
          value={formData.capacity}
          onChange={handleChange}
          required
        />

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.actions}>
          <Link to="/events" style={styles.cancel}>Cancel</Link>
          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? "Creating..." : "＋ Create Event"}
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: "850px", margin: "40px auto", padding: "0 20px" },
  header: { marginBottom: "25px" },
  back: { color: "#6366f1", fontWeight: "600", fontSize: "14px" },
  title: { fontSize: "30px", fontWeight: "800", marginTop: "15px" },
  subtitle: { color: "#64748b", marginTop: "8px" },
  card: {
    background: "white",
    padding: "32px",
    borderRadius: "18px",
    boxShadow: "0 5px 25px rgba(15,23,42,0.06)",
  },
  sectionTitle: {
    fontSize: "17px",
    marginBottom: "22px",
    paddingBottom: "13px",
    borderBottom: "1px solid #eef0f5",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "18px",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "20px",
    marginTop: "15px",
  },
  cancel: { color: "#64748b", fontWeight: "600", fontSize: "14px" },
  error: { color: "#dc2626", fontSize: "14px", marginBottom: "15px" },
};

export default CreateEvent;