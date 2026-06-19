import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "20px",
        padding: "15px",
        background: "#0d6efd",
      }}
    >
      <Link to="/" style={{ color: "white" }}>Home</Link>
      <Link to="/students" style={{ color: "white" }}>Students</Link>
      <Link to="/add-student" style={{ color: "white" }}>Add Student</Link>
      <Link to="/login" style={{ color: "white" }}>Login</Link>
      <Link to="/documentation" style={{ color: "white" }}>Documentation</Link>
      <Link to="/presentation" style={{ color: "white" }}>Presentation</Link>
      <Link to="/screenshots" style={{ color: "white" }}>Screenshots</Link>
    </nav>
  );
}

export default Navbar;