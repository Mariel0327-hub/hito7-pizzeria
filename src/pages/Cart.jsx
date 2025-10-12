import { useCart } from "../context/CartContext.jsx";

const clp = (n) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" }).format(n);

export default function Cart() {
  const { cart, increment, decrement, removeFromCart, total } = useCart();

  if (!cart.length) {
    return (
      <section className="container my-4">
        <h2>Tu carrito está vacío</h2>
      </section>
    );
  }

  return (
    <section className="container my-4">
      <h2 className="mb-3">Carrito</h2>

      <ul className="list-group mb-3">
        {cart.map((p) => (
          <li key={p.id} className="list-group-item d-flex align-items-center gap-3">
            <img src={p.img} alt={p.name} width={64} height={64} style={{ objectFit: "cover" }} />

            <div className="me-auto">
              <strong>{p.name}</strong>
              <div className="text-muted small">{clp(p.price)} c/u</div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => decrement(p.id)}
                aria-label={`Disminuir ${p.name}`}
              >
                -
              </button>
              <span className="px-2">{p.qty}</span>
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => increment(p.id)}
                aria-label={`Aumentar ${p.name}`}
              >
                +
              </button>
            </div>

            <div className="ms-3 fw-semibold">{clp(p.price * p.qty)}</div>

            <button
              className="btn btn-outline-danger btn-sm ms-3"
              onClick={() => removeFromCart(p.id)}
              aria-label={`Quitar ${p.name}`}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      <hr />
      <h3>Total: {clp(total)}</h3>
    </section>
  );
}
