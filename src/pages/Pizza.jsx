import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Pizza() {
  const { id } = useParams();
  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    const fetchPizza = async () => {
      try {
        const res = await fetch(`/api/pizzas/${id}`); // misma API; requisito del hito
        if (!res.ok) throw new Error("No se pudo cargar la pizza");
        const data = await res.json();
        setPizza(data);
      } catch (e) {
        setErr(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPizza();
  }, [id]);

  if (loading) return <p>Cargando pizza…</p>;
  if (err) return <p style={{ color: "#b00" }}>{err}</p>;
  if (!pizza) return <p>Pizza no encontrada</p>;

  return (
    <div className="container">
      <h1>{pizza.name}</h1>
      <img
        src={pizza.img || "https://picsum.photos/seed/pizza/800/400"}
        alt={pizza.name}
        style={{ maxWidth: "100%", borderRadius: 12 }}
      />
      <p>{pizza.description}</p>
      <strong>${Number(pizza.price).toLocaleString()}</strong>
    </div>
  );
}
