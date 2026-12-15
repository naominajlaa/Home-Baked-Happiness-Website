import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../Components/ProductCard";
import { useProducts } from "../Utils/ProductsContext.jsx";
import { fetchEditions } from "../Utils/supabaseApi";

export default function Home() {
  const { products, loading, error } = useProducts();
  const [editions, setEditions] = useState([]);
  const [editionsError, setEditionsError] = useState("");
  const featured = products
    .filter(({ featured, available }) => featured && available)
    .slice(0, 3);

  useEffect(() => {
    let active = true;

    fetchEditions()
      .then((data) => {
        if (active) setEditions(data.filter(({ active }) => active));
      })
      .catch((loadError) => {
        if (active) {
          setEditionsError(
            loadError instanceof Error
              ? loadError.message
              : "Gagal memuat edisi.",
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Homemade with love</span>
          <h1>Hidangan istimewa untuk setiap momen.</h1>
          <p>
            Nikmati pilihan katering, bakery, pastry, pudding, dan dessert dari
            Home Baked Happiness.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/katalog">
              Lihat Katalog
            </Link>
            <Link className="button button-outline" to="/keranjang">
              Pesan Sekarang
            </Link>
          </div>
        </div>
        <img
          src="/assets/photos/Mede-Salted-Egg.jpe"
          alt="Hidangan makanan tersaji di meja"
        />
      </section>
      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Pilihan favorit</span>
            <h2>Produk Unggulan</h2>
          </div>
          <Link to="/katalog">Lihat semua →</Link>
        </div>
        {loading ? (
          <p role="status">Memuat produk...</p>
        ) : error ? (
          <p className="error-message" role="alert">
            Produk gagal dimuat: {error}
          </p>
        ) : featured.length ? (
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p>Belum ada produk unggulan.</p>
        )}
      </section>
      <section className="section seasonal">
        <span className="eyebrow">Special moments</span>
        <h2>Edisi Musiman</h2>
        <p>Temukan pilihan spesial untuk momen hari raya dan perayaan.</p>
        {editionsError && (
          <p className="error-message" role="alert">
            Edisi gagal dimuat: {editionsError}
          </p>
        )}
        <div className="edition-grid">
          {editions.map((edition) => (
            <article className="edition-card" key={edition.id}>
              <img
                src={edition.banner || "/assets/nastar.jpe"}
                alt={`Edisi ${edition.name}`}
              />
              <div>
                <h3>{edition.name}</h3>
                <p>{edition.period}</p>
              </div>
            </article>
          ))}
        </div>
        <Link className="button" to="/edisi">
          Jelajahi Edisi
        </Link>
      </section>
    </>
  );
}
