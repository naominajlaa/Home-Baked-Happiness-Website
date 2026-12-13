import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProducts } from "../Utils/storage";
import { useCart } from "../Components/CartFeature.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const product = getProducts().find((item) => item.id === Number(id));
  if (!product)
    return (
      <section className="section">
        <h1>Produk tidak ditemukan</h1>
        <Link to="/katalog">Kembali ke katalog</Link>
      </section>
    );
  const { name, image, description, available, variants, category } = product;
  return (
    <section className="section detail-layout">
      <img src={image} alt={name} />
      <div>
        <span className="eyebrow">{category}</span>
        <h1>{name}</h1>
        <p>{description}</p>
        <p>
          <strong>Varian:</strong> {variants?.join(", ") || "Reguler"}
        </p>
        {available ? (
          <button
            className="button"
            type="button"
            onClick={() => {
              addToCart(product);
              setAdded(true);
            }}
          >
            Tambah ke Keranjang
          </button>
        ) : (
          <span className="sold-label inline">Produk sedang habis</span>
        )}
        {added && (
          <p className="success-message" role="status">
            Ditambahkan ke keranjang.{" "}
            <Link className="text-link" to="/keranjang">
              Lihat keranjang
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
