import { useEffect, useState } from "react";
import { fetchOrders, updateOrderStatus } from "../../Utils/supabaseApi";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  async function loadOrders() {
    try {
      const data = await fetchOrders();
      setOrders(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function changeStatus(id, status) {
    try {
      await updateOrderStatus(id, status);
      await loadOrders();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="section">
      <h1>Daftar Pesanan</h1>

      {error && <p className="error-message">{error}</p>}

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Nomor HP</th>
              <th>Produk</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.customer_name}</td>
                <td>{order.customer_phone}</td>

                <td>
                  {order.items.map((item, index) => (
                    <div key={index}>
                      {item.name} × {item.quantity}
                    </div>
                  ))}
                </td>

                <td>Rp {Number(order.total).toLocaleString("id-ID")}</td>

                <td>
                  <select
                    value={order.status}
                    onChange={(e) => changeStatus(order.id, e.target.value)}
                  >
                    <option>Menunggu konfirmasi</option>
                    <option>Diproses</option>
                    <option>Selesai</option>
                    <option>Dibatalkan</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
