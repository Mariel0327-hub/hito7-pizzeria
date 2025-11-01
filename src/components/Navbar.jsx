import { Link, NavLink } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Navbar() {
  const { token, logout } = useUser();

  return (
    <nav className="nav">
      <Link to="/" className="brand">🍕 Mamma Mia</Link>
      <div className="links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/cart">Total</NavLink>
        {token ? (
          <>
            <NavLink to="/profile">Profile</NavLink>
            <button className="btn" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
