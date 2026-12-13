import { Link } from "react-router-dom";
import ProductCard from "../Components/ProductCard";
import { getEditions, getProducts } from "../Utils/storage";
import { getWhatsAppUrl } from "../Utils/whatsapp";

export default function Home() {
  const products = getProducts();
  const featured = products
    .filter(({ featured, available }) => featured && available)
    .slice(0, 3);
  const editions = getEditions().filter(({ active }) => active);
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
            <a
              className="button button-outline"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
            >
              Pesan Sekarang
            </a>
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200"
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
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <section className="section seasonal">
        <span className="eyebrow">Special moments</span>
        <h2>Edisi Musiman</h2>
        <p>Temukan pilihan spesial untuk momen hari raya dan perayaan.</p>
        <div className="edition-grid">
          {editions.map((edition) => (
            <article className="edition-card" key={edition.id}>
              <img src={edition.banner} alt={`Edisi ${edition.name}`} />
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
