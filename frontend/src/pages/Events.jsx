import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEvents = async () => {
    try {
      const response = await api.get("/events");
      setEvents(response.data);
    } catch (err) {
      setError("Unable to load events. Please login again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      await api.delete(`/events/${id}`);
      setEvents((previous) => previous.filter((event) => event.id !== id));
    } catch (err) {
      alert("Failed to delete event.");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <main style={styles.container}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.title}>Manage Events</h1>
            <p style={styles.subtitle}>Organize and manage all your events.</p>
          </div>

          <Link to="/create-event" className="primary-btn">
            + Create New Event
          </Link>
        </header>

        <div style={styles.summary}>
          <div style={styles.summaryIcon}>▣</div>
          <div>
            <p style={styles.summaryLabel}>Total Events</p>
            <h2>{events.length}</h2>
          </div>
        </div>

        {loading ? (
          <p>Loading events...</p>
        ) : error ? (
          <p style={styles.error}>{error}</p>
        ) : events.length === 0 ? (
          <div style={styles.empty}>
            <div style={{ fontSize: "45px" }}>📅</div>
            <h3>No events yet</h3>
            <p>Create your first event to get started.</p>
            <Link to="/create-event" className="primary-btn">
              Create Event
            </Link>
          </div>
        ) : (
          <div style={styles.grid}>
            {events.map((event) => (
              <div key={event.id} style={styles.card}>
                <div style={styles.cardTop}>
                  <span style={styles.eventIcon}>📅</span>
                  <span style={{
                    ...styles.badge,
                    background: event.status === "PUBLISHED" ? "#dcfce7" : "#fef3c7",
                    color: event.status === "PUBLISHED" ? "#15803d" : "#92400e",
                  }}>
                    {event.status || "DRAFT"}
                  </span>
                </div>

                <h3 style={styles.eventTitle}>{event.title}</h3>
                <p style={styles.location}>📍 {event.location || "Location not set"}</p>

                <div style={styles.details}>
                  <div>
                    <span style={styles.label}>CAPACITY</span>
                    <strong>{event.capacity ?? "Not set"}</strong>
                  </div>
                  <div>
                    <span style={styles.label}>EVENT ID</span>
                    <strong>#{event.id}</strong>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(event.id)}
                  style={styles.deleteBtn}
                >
                  🗑 Delete Event
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

const styles = {
  container: { flex: 1, minWidth: 0, margin: "35px auto", padding: "0 24px" },
  header: {
    display: "flex", justifyContent: "space-between",
    alignItems: "center", flexWrap: "wrap", gap: "20px", marginBottom: "30px",
  },
  title: { fontSize: "30px", fontWeight: "800" },
  subtitle: { color: "#64748b", marginTop: "8px" },
  summary: {
    display: "flex", alignItems: "center", gap: "18px",
    background: "white", padding: "22px", borderRadius: "15px",
    width: "230px", marginBottom: "30px",
    boxShadow: "0 4px 20px rgba(15,23,42,0.05)",
  },
  summaryIcon: {
    width: "48px", height: "48px", borderRadius: "12px",
    background: "#eef2ff", color: "#6366f1",
    display: "grid", placeItems: "center", fontSize: "24px",
  },
  summaryLabel: { color: "#64748b", fontSize: "13px" },
  grid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
    gap: "22px",
  },
  card: {
    background: "white", padding: "24px", borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(15,23,42,0.05)",
  },
  cardTop: { display: "flex", justifyContent: "space-between", marginBottom: "20px" },
  eventIcon: {
    background: "#eef2ff", padding: "12px", borderRadius: "12px", fontSize: "22px",
  },
  badge: { padding: "7px 12px", borderRadius: "20px", fontSize: "11px", fontWeight: "700" },
  eventTitle: { fontSize: "19px", marginBottom: "10px" },
  location: { color: "#64748b", fontSize: "14px", marginBottom: "22px" },
  details: {
    display: "flex", justifyContent: "space-between",
    padding: "15px 0", borderTop: "1px solid #eef0f5",
  },
  label: { display: "block", fontSize: "10px", color: "#94a3b8", marginBottom: "7px" },
  deleteBtn: {
    width: "100%", padding: "11px", borderRadius: "9px",
    background: "#fef2f2", color: "#dc2626", fontWeight: "600",
    marginTop: "15px",
  },
  empty: {
    textAlign: "center", background: "white", padding: "55px 20px",
    borderRadius: "16px",
  },
  error: { color: "#dc2626" },
};

export default Events;