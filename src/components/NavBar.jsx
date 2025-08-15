
import { Link } from "react-router-dom";

export default function NavBar() {
  const linkStyle = {
    color: "orange",
    textDecoration: "none",
    marginRight: "20px",
    fontWeight: "bold",
    fontSize: "18px",
    transition: "color 0.3s ease",
  };

  const navStyle = {
    background: "#705f13ff",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 6px rgba(112, 31, 58, 0.11)",
    
  };

  return (
    <nav style={navStyle}>
      <h2 style={{ color: "white", margin: 0 }}>🐾 ANIMAL APP</h2>
      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/animals" style={linkStyle}>Animals</Link>
        <Link to="/about" style={linkStyle}>About</Link>
      </div>
    </nav>
  );
}
