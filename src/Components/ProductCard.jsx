import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartFeature.jsx";

export default function ProductCard({ product }) {
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const { id, name, image, description, available, category } = product;
  return (
    <article className="product-card">
      <Link to={`/produk/${id}`} className="product-image">
        <img
          src={
            image || "https://placehold.co/600x420?text=Home+Baked+Happiness"
          }
          alt={name}
          loading="lazy"
        />
        {!available && <span className="sold-label">Habis</span>}
      </Link>
      <div className="product-content">
        <small>{category}</small>
        <h3>{name}</h3>
        <p>{description}</p>
        <button
          className="button"
          type="button"
          disabled={!available}
          onClick={() => {
            addToCart(product);
            setAdded(true);
          }}
        >
          {available ? "Tambah ke Keranjang" : "Sedang habis"}
        </button>
        {added && (
          <small className="success-message" role="status">
            Ditambahkan ke keranjang.
          </small>
        )}
      </div>
    </article>
  );
}
