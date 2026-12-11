import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  return (
    <div style={styles.layout}>
      <Sidebar />

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.title}>Dashboard</h1>
            <p style={styles.subtitle}>
              Welcome to your EventHub workspace!
            </p>
          </div>

          <Link to="/create-event" className="primary-btn">
            + Create New Event
          </Link>
        </header>

        <div style={styles.grid}>
          {[
            ["▣", "Manage Events", "Create and manage your events", "/events"],
            ["＋", "Create Event", "Launch your next event", "/create-event"],
            ["♙", "Participants", "View event registrations", "/participants"],
          ].map(([icon, title, description, path]) => (
            <Link to={path} key={title} style={styles.card}>
              <div style={styles.icon}>{icon}</div>
              <h3>{title}</h3>
              <p style={styles.description}>{description}</p>
              <span style={styles.explore}>Explore →</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

const styles = {
  layout: { display: "flex", minHeight: "100vh" },
  main: { flex: 1, minWidth: 0, padding: "35px" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "18px",
    marginBottom: "35px",
  },
  title: { fontSize: "30px", fontWeight: "800" },
  subtitle: { color: "#64748b", marginTop: "8px" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "22px",
  },
  card: {
    background: "white",
    padding: "25px",
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(15,23,42,0.05)",
  },
  icon: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    background: "#eef2ff",
    color: "#6366f1",
    display: "grid",
    placeItems: "center",
    fontSize: "24px",
    marginBottom: "20px",
  },
  description: { color: "#64748b", fontSize: "14px", marginTop: "10px" },
  explore: {
    display: "block",
    color: "#6366f1",
    fontWeight: "600",
    fontSize: "13px",
    marginTop: "20px",
  },
};

export default Dashboard;