import { formatCLP } from "../data/format";
import { useCart } from "../context/CartContext.jsx";
import { Link } from "react-router-dom";

export default function CardPizza({ id, name, price, ingredients, img }) {
  const { addToCart } = useCart();

  return (
    <div className="card h-100 shadow-sm rounded-3">
      <img
        src={img}
        className="card-img-top"
        alt={`Pizza ${name}`}
        style={{ height: 220, objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title mb-1">{name}</h5>
        <small className="text-muted">
          {ingredients?.length
            ? `Ingredientes: ${ingredients.join(", ")}`
            : "Ingredientes no disponibles"}
        </small>

        <div className="mt-auto d-flex justify-content-between align-items-center pt-3">
          <span className="fw-bold">${formatCLP(price)}</span>

          <div className="d-flex w-100 justify-content-between align-items-center ms-3">
            <Link className="btn btn-outline-secondary btn-sm" to={`/pizza/${id}`}>
              Ver Más <i className="bi bi-eye ms-1" />
            </Link>

            <button
              className="btn btn-dark btn-sm"
              onClick={() => addToCart({ id, name, price, img })}
              aria-label={`Añadir ${name} al carrito`}
            >
              Añadir <i className="bi bi-cart ms-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
