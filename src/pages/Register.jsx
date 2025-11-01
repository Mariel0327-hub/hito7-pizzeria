import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Register() {
  const { setToken } = useUser();
  const nav = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setToken(true); // simulación de registro
    nav("/");
  };

  return (
    <div className="container">
      <h1>Register</h1>
      <form onSubmit={handleRegister} style={{ display: "grid", gap: 12, maxWidth: 360 }}>
        <input placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button className="btn" type="submit">Crear cuenta</button>
      </form>
    </div>
  );
}

