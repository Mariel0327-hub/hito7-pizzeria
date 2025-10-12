import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const clp = (n) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" }).format(n);

export default function Navbar() {
  const navigate = useNavigate();
  const { total } = useCart();

  return (
    <nav style={{ display: "flex", gap: "1rem", padding: "1rem", borderBottom: "1px solid #ddd" }}>
      <Link to="/">Home</Link>
      <Link to="/register">Register</Link>
      <Link to="/login">Login</Link>
      <Link to="/profile">Profile</Link>
      <button onClick={() => navigate("/cart")} aria-label="Ir al carrito">🛒 Total: {clp(total)}</button>
    </nav>
  );
}
