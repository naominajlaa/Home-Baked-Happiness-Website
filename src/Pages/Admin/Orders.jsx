import { useState } from "react";
import { getOrders, saveData } from "../../Utils/storage";
import { money } from "../../Data";

export default function Orders() {
  const [orders, setOrders] = useState(getOrders);
  const update = (id, field, value) => {
    const next = orders.map((o) =>
      o.id === id ? { ...o, [field]: value } : o,
    );
    setOrders(next);
    saveData("hbh_orders", next);
  };
  return (
    <>
      <div className="admin-title">
        <h1>Daftar Pesanan</h1>
      </div>
      <section className="admin-panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Pelanggan</th>
                <th>Produk</th>
                <th>Jumlah</th>
                <th>Tanggal</th>
                <th>Total</th>
                <th>Status pesanan</th>
                <th>Pembayaran</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    {o.name}
                    <small>{o.phone}</small>
                  </td>
                  <td>{o.product}</td>
                  <td>{o.quantity}</td>
                  <td>{o.date}</td>
                  <td>{money(o.total)}</td>
                  <td>
                    <select
                      value={o.status}
                      onChange={(e) => update(o.id, "status", e.target.value)}
                    >
                      <option>Menunggu konfirmasi</option>
                      <option>Diproses</option>
                      <option>Selesai</option>
                      <option>Dibatalkan</option>
                    </select>
                  </td>
                  <td>
                    <select
                      value={o.payment}
                      onChange={(e) => update(o.id, "payment", e.target.value)}
                    >
                      <option>Belum dibayar</option>
                      <option>Menunggu verifikasi</option>
                      <option>Lunas</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!orders.length && <p>Belum ada pesanan.</p>}
      </section>
    </>
  );
}
