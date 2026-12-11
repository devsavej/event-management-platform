import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Participants() {
  const [eventId, setEventId] = useState("");
  const [keyword, setKeyword] = useState("");
  const [participants, setParticipants] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchParticipants = async (search = false) => {
    if (!eventId) {
      setError("Please enter an Event ID.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const url = search && keyword.trim()
        ? `/public/events/${eventId}/participants/search?keyword=${encodeURIComponent(keyword)}`
        : `/public/events/${eventId}/participants`;

      const response = await api.get(url);
      setParticipants(response.data);
    } catch (err) {
      setError("Unable to load participants. Check Event ID and login.");
      setParticipants([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div>
          <Link to="/dashboard" style={styles.back}>← Back to Dashboard</Link>
          <h1 style={styles.title}>Participants</h1>
          <p style={styles.subtitle}>View and search event registrations.</p>
        </div>
      </header>

      <div style={styles.stats}>
        <div style={styles.statIcon}>♙</div>
        <div>
          <p style={styles.statLabel}>Total Participants</p>
          <h2>{participants.length}</h2>
        </div>
      </div>

      <div style={styles.searchCard}>
        <h3 style={styles.heading}>Find Participants</h3>

        <label>Event ID</label>
        <div style={styles.searchRow}>
          <input
            type="number"
            min="1"
            placeholder="Enter Event ID"
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
          />
          <button
            className="primary-btn"
            onClick={() => fetchParticipants(false)}
            disabled={loading}
          >
            Load Participants
          </button>
        </div>

        <label>Search by Name or Email</label>
        <div style={styles.searchRow}>
          <input
            type="text"
            placeholder="Enter participant name or email"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") fetchParticipants(true);
            }}
          />
          <button
            className="primary-btn"
            onClick={() => fetchParticipants(true)}
            disabled={loading}
          >
            Search
          </button>
        </div>
      </div>

      {error && <p style={styles.error}>{error}</p>}
      {loading && <p style={styles.info}>Loading participants...</p>}

      {!loading && participants.length > 0 && (
        <div style={styles.tableCard}>
          <h3 style={styles.heading}>Registered Participants</h3>

          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>Participant</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Registration ID</th>
                </tr>
              </thead>
              <tbody>
                {participants.map((participant) => (
                  <tr key={participant.id}>
                    <td><strong>{participant.name}</strong></td>
                    <td>{participant.email}</td>
                    <td>{participant.phone || "—"}</td>
                    <td>
                      <span style={styles.registrationId}>
                        {participant.registrationId}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!loading && participants.length === 0 && !error && (
        <div style={styles.empty}>
          <div style={{ fontSize: "42px" }}>👥</div>
          <h3>No participants to display</h3>
          <p>Enter an Event ID to view its registrations.</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: "1200px", margin: "40px auto", padding: "0 24px" },
  header: { marginBottom: "30px" },
  back: { color: "#6366f1", fontSize: "14px", fontWeight: "600" },
  title: { fontSize: "30px", fontWeight: "800", marginTop: "15px" },
  subtitle: { color: "#64748b", marginTop: "8px" },
  stats: {
    display: "flex", alignItems: "center", gap: "18px",
    background: "white", padding: "22px", borderRadius: "15px",
    width: "250px", marginBottom: "25px",
    boxShadow: "0 4px 20px rgba(15,23,42,0.05)",
  },
  statIcon: {
    width: "48px", height: "48px", borderRadius: "12px",
    background: "#eef2ff", color: "#6366f1",
    display: "grid", placeItems: "center", fontSize: "25px",
  },
  statLabel: { color: "#64748b", fontSize: "13px" },
  searchCard: {
    background: "white", padding: "25px", borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(15,23,42,0.05)", marginBottom: "25px",
  },
  heading: { fontSize: "18px", marginBottom: "20px" },
  searchRow: {
    display: "flex", alignItems: "center", gap: "12px",
    flexWrap: "wrap", marginBottom: "12px",
  },
  tableCard: {
    background: "white", padding: "25px", borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(15,23,42,0.05)",
  },
  registrationId: {
    background: "#eef2ff", color: "#4f46e5",
    padding: "6px 9px", borderRadius: "6px", fontSize: "12px",
  },
  empty: {
    textAlign: "center", background: "white", padding: "50px 20px",
    borderRadius: "16px", color: "#64748b",
  },
  error: { color: "#dc2626", margin: "15px 0" },
  info: { color: "#6366f1", margin: "15px 0" },
};

export default Participants;