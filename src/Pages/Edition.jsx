import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import ProductCard from "../Components/ProductCard";
import { getWhatsAppUrl } from "../Utils/whatsapp";
import { useProducts } from "../Utils/ProductsContext.jsx";
import { fetchEditions } from "../Utils/supabaseApi";

export default function Editions() {
  const { whatsappNumber } = useOutletContext();
  const { products, loading, error } = useProducts();
  const [editions, setEditions] = useState([]);
  const [editionsLoading, setEditionsLoading] = useState(true);
  const [editionsError, setEditionsError] = useState("");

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
      })
      .finally(() => {
        if (active) setEditionsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading || editionsLoading) {
    return (
      <section className="section page-section">
        <p role="status">Memuat edisi...</p>
      </section>
    );
  }
  if (error) {
    return (
      <section className="section page-section">
        <p className="error-message" role="alert">
          Produk gagal dimuat: {error}
        </p>
      </section>
    );
  }
  if (editionsError) {
    return (
      <section className="section page-section">
        <p className="error-message" role="alert">
          Edisi gagal dimuat: {editionsError}
        </p>
      </section>
    );
  }

  return (
    <section className="section page-section">
      <span className="eyebrow">Seasonal collection</span>
      <h1>Edisi Spesial</h1>
      <p>Katalog pilihan untuk momen perayaan dan hari raya.</p>
      {editions.map((edition) => {
        const selectedProductIds = Array.isArray(edition.productIds)
          ? edition.productIds
          : products
              .filter((product) => product.available)
              .slice(0, 3)
              .map((product) => product.id);
        const selectedProductIdsSet = new Set(
          selectedProductIds.map(String),
        );
        const editionProducts = products.filter((product) =>
          selectedProductIdsSet.has(String(product.id)),
        );

        return (
          <div className="seasonal-edition" key={edition.id}>
            <article className="edition-detail">
              <img
                src={edition.banner || "/assets/nastar.jpe"}
                alt={`Banner ${edition.name}`}
              />
              <div>
                <h2>{edition.name}</h2>
                <p>{edition.period}</p>
                <a
                  href={getWhatsAppUrl(
                    `Halo Home Baked Happiness, saya ingin menanyakan ketersediaan edisi ${edition.name}.`,
                    whatsappNumber,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  Tanyakan ketersediaan →
                </a>
              </div>
            </article>
            <h2>Produk dalam edisi ({editionProducts.length})</h2>
            {editionProducts.length ? (
              <div className="product-grid">
                {editionProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p>Belum ada produk yang dipilih untuk edisi ini.</p>
            )}
          </div>
        );
      })}
      {!editions.length && <p>Belum ada edisi spesial yang aktif.</p>}
    </section>
  );
}
