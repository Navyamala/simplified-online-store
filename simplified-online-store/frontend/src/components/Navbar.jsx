import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#222", color: "white" }}>
      <Link to="/" style={{ marginRight: "15px", color: "white" }}>Home</Link>
      <Link to="/cart" style={{ marginRight: "15px", color: "white" }}>Cart</Link>
      <Link to="/login" style={{ color: "white" }}>Login</Link>
    </nav>
  );
}