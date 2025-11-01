import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Login() {
  const { setToken } = useUser();
  const nav = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setToken(true); // simulación de login
    nav("/");
  };

  return (
    <div className="container">
      <h1>Login</h1>
      <form onSubmit={handleLogin} style={{ display: "grid", gap: 12, maxWidth: 360 }}>
        <input placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button className="btn" type="submit">Ingresar</button>
      </form>
    </div>
  );
}
