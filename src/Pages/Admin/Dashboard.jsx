import { getOrders, getProducts } from "../../Utils/storage";
import { money } from "../../Data";

export default function Dashboard() {
  const orders = getOrders();
  const products = getProducts();
  const today = new Date().toDateString();
  const todayOrders = orders.filter(
    (item) => new Date(item.createdAt).toDateString() === today,
  );
  const portions = todayOrders.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0,
  );
  const revenue = orders.reduce(
    (sum, item) => sum + Number(item.total || 0),
    0,
  );
  return (
    <>
      <div className="admin-title">
        <div>
          <span className="eyebrow">Overview</span>
          <h1>Dashboard</h1>
        </div>
      </div>
      <div className="stats-grid">
        <article>
          <small>Total Produk</small>
          <strong>{products.length}</strong>
        </article>
        <article>
          <small>Total Pesanan</small>
          <strong>{orders.length}</strong>
        </article>
        <article>
          <small>Pesanan Hari Ini</small>
          <strong>{todayOrders.length}</strong>
        </article>
        <article>
          <small>Porsi Hari Ini</small>
          <strong>{portions}</strong>
        </article>
      </div>
      <section className="admin-panel">
        <h2>Ringkasan Penjualan</h2>
        <p>
          Total nilai pesanan tersimpan: <strong>{money(revenue)}</strong>
        </p>
        <p>Catatan: data pada versi demo tersimpan di browser ini.</p>
      </section>
    </>
  );
}
