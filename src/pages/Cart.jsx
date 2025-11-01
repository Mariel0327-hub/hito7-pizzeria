import { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";

export default function Cart() {
  const { token } = useUser();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart") || "[]");
    setItems(data);
  }, []);

  const total = items.reduce((acc, it) => acc + (it.price || 0) * (it.qty || 1), 0);

  return (
    <div className="container">
      <h1>Carrito</h1>
      {items.length === 0 ? (
        <p>Tu carrito está vacío</p>
      ) : (
        <>
          <ul className="list">
            {items.map((it, i) => (
              <li key={i} className="row">
                <span>{it.name}</span>
                <strong>${(it.price * (it.qty || 1)).toLocaleString()}</strong>
              </li>
            ))}
          </ul>
          <h3>Total: ${total.toLocaleString()}</h3>
          <button className="btn" disabled={!token}>
            Pagar
          </button>
          {!token && <p style={{ color: "#b00" }}>Debes iniciar sesión para pagar.</p>}
        </>
      )}
    </div>
  );
}
