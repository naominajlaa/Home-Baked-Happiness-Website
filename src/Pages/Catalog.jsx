import { useMemo, useState } from "react";
import ProductCard from "../Components/ProductCard";
import { categories } from "../Data";
import { useProducts } from "../Utils/ProductsContext.jsx";

export default function Catalog() {
  const [category, setCategory] = useState("Semua");
  const [search, setSearch] = useState("");
  const { products, loading, error } = useProducts();
  const filtered = useMemo(
    () =>
      products.filter((product) => {
        const matchCategory =
          category === "Semua" || product.category === category;
        const matchSearch = product.name
          .toLowerCase()
          .includes(search.toLowerCase());
        return matchCategory && matchSearch;
      }),
    [products, category, search],
  );
  return (
    <section className="section page-section catalog-page">
      <span className="eyebrow">Our menu</span>
      <h1>Katalog Produk</h1>
      <p className="catalog-intro">
        Pilih menu favorit untuk acara, kebutuhan kantor, atau teman bersantai.
      </p>
      <div className="catalog-tools">
        <input
          aria-label="Cari produk"
          placeholder="Cari nama produk..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="Filter kategori"
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      {loading ? (
        <p className="catalog-status" role="status">
          Memuat produk...
        </p>
      ) : error ? (
        <p className="catalog-status catalog-status-error" role="alert">
          Produk gagal dimuat: {error}
        </p>
      ) : filtered.length ? (
        <div className="product-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="catalog-status catalog-status-empty">
          Produk tidak ditemukan.
        </p>
      )}
    </section>
  );
}
