import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useProducts } from "../Utils/ProductsContext.jsx";
import { useCart } from "../Components/CartFeature.jsx";
import { getProductImage } from "../Utils/images";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { products, loading, error } = useProducts();
  const [added, setAdded] = useState(false);
  if (loading) {
    return (
      <section className="section">
        <p role="status">Memuat produk...</p>
      </section>
    );
  }
  if (error) {
    return (
      <section className="section">
        <p className="error-message" role="alert">
          Produk gagal dimuat: {error}
        </p>
      </section>
    );
  }
  const product = products.find((item) => item.id === Number(id));
  if (!product)
    return (
      <section className="section">
        <h1>Produk tidak ditemukan</h1>
        <Link to="/katalog">Kembali ke katalog</Link>
      </section>
    );
  const { name, description, available, variants, category } = product;
  return (
    <section className="section detail-layout">
      <img src={getProductImage(product)} alt={name} />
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
