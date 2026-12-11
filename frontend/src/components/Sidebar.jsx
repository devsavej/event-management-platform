import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "⌂" },
    { name: "Manage Events", path: "/events", icon: "▣" },
    { name: "Create Event", path: "/create-event", icon: "＋" },
    { name: "Participants", path: "/participants", icon: "♙" },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <aside style={styles.sidebar}>
      <h2 style={styles.logo}>
        Event<span style={{ color: "#a5b4fc" }}>Hub.</span>
      </h2>

      <p style={styles.label}>MAIN MENU</p>

      {menuItems.map((item) => {
        const active = location.pathname === item.path;

        return (
          <Link
            key={item.path}
            to={item.path}
            style={{
              ...styles.link,
              background: active ? "#6366f1" : "transparent",
              color: active ? "white" : "#cbd5e1",
            }}
          >
            <span style={{ fontSize: "20px" }}>{item.icon}</span>
            {item.name}
          </Link>
        );
      })}

      <button onClick={logout} style={styles.logout}>
        ↪ Logout
      </button>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: "245px",
    minHeight: "100vh",
    background: "#171b3b",
    padding: "30px 20px",
    flexShrink: 0,
  },
  logo: {
    color: "white",
    fontSize: "24px",
    marginBottom: "45px",
  },
  label: {
    color: "#94a3b8",
    fontSize: "11px",
    fontWeight: "700",
    marginBottom: "15px",
  },
  link: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "13px 15px",
    borderRadius: "9px",
    marginBottom: "9px",
    fontSize: "14px",
    fontWeight: "600",
    transition: "0.2s",
  },
  logout: {
    width: "100%",
    textAlign: "left",
    padding: "13px 15px",
    borderRadius: "9px",
    marginTop: "45px",
    background: "#dc2626",
    color: "white",
    fontWeight: "600",
  },
};

export default Sidebar;