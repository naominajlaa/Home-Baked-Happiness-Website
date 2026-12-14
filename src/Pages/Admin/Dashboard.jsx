import { useEffect, useState } from "react";
import { supabase } from "../../Utils/supabase";

export default function Dashboard() {
  const [products, setProducts] = useState(0);
  const [orders, setOrders] = useState(0);
  const [pending, setPending] = useState(0);

  useEffect(() => {
    async function loadData() {
      const p = await supabase
        .from("products")
        .select("*", { count: "exact", head: true });

      const o = await supabase
        .from("orders")
        .select("*", { count: "exact", head: true });

      const waiting = await supabase
        .from("orders")
        .select("*", { count: "exact", head: true })
        .eq("status", "Menunggu konfirmasi");

      setProducts(p.count || 0);
      setOrders(o.count || 0);
      setPending(waiting.count || 0);
    }

    loadData();
  }, []);

  return (
    <section className="section">
      <h1>Dashboard Admin</h1>

      <div className="stats-grid">
        <article className="info-card">
          <h3>Total Produk</h3>
          <h2>{products}</h2>
        </article>

        <article className="info-card">
          <h3>Total Pesanan</h3>
          <h2>{orders}</h2>
        </article>

        <article className="info-card">
          <h3>Menunggu Konfirmasi</h3>
          <h2>{pending}</h2>
        </article>
      </div>
    </section>
  );
}
