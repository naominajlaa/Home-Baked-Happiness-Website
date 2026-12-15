import { useEffect, useRef, useState } from "react";
import {
  checkoutOrder,
  fetchOrders,
  updateOrderStatus,
} from "../../Utils/supabaseApi";
import { useProducts } from "../../Utils/ProductsContext.jsx";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  address: "",
  date: "",
  time: "",
  note: "",
};

const createItem = (key) => ({ key, productId: "", quantity: 1 });

export default function Orders() {
  const {
    products,
    loading: productsLoading,
    error: productsError,
  } = useProducts();
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [items, setItems] = useState([createItem(0)]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const nextItemKey = useRef(1);

  async function loadOrders() {
    try {
      setOrders(await fetchOrders());
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat pesanan.");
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
      setError(err instanceof Error ? err.message : "Gagal mengubah status.");
    }
  }

  function updateForm(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function updateItem(key, field, value) {
    setItems((current) =>
      current.map((item) =>
        item.key === key ? { ...item, [field]: value } : item,
      ),
    );
  }

  async function createManualOrder(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    const orderItems = items.map((item) => ({
      product: products.find((product) => String(product.id) === item.productId),
      quantity: Number(item.quantity),
    }));

    if (
      orderItems.some(
        (item) => !item.product || !Number.isInteger(item.quantity) || item.quantity < 1,
      )
    ) {
      setError("Pilih produk dan jumlah yang valid untuk setiap baris.");
      return;
    }

    setSaving(true);
    try {
      const orderId = await checkoutOrder(
        {
          ...form,
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          address: form.address.trim(),
          note: form.note.trim(),
        },
        orderItems,
      );

      setForm(initialForm);
      setItems([createItem(nextItemKey.current++)]);
      setMessage(`Pesanan berhasil ditambahkan. Nomor pesanan: ${orderId}`);
      await loadOrders();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal membuat pesanan.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="section">
      <h1>Daftar Pesanan</h1>

      <form
        className="form-card manual-order-form"
        onSubmit={createManualOrder}
      >
        <h2>Input Pesanan Manual</h2>

        <div className="form-row">
          <label>
            Nama pelanggan
            <input
              name="name"
              required
              value={form.name}
              onChange={updateForm}
            />
          </label>
          <label>
            Nomor WhatsApp
            <input
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={updateForm}
            />
          </label>
        </div>

        <label>
          Email (opsional)
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={updateForm}
          />
        </label>

        <fieldset className="manual-order-items">
          <legend>Produk pesanan</legend>
          {items.map((item) => (
            <div className="manual-order-item" key={item.key}>
              <label>
                Produk
                <select
                  required
                  value={item.productId}
                  onChange={(event) =>
                    updateItem(item.key, "productId", event.target.value)
                  }
                  disabled={productsLoading || products.length === 0}
                >
                  <option value="">Pilih produk</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                      {!product.available ? " (Tidak tersedia)" : ""}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Jumlah
                <input
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={item.quantity}
                  onChange={(event) =>
                    updateItem(item.key, "quantity", event.target.value)
                  }
                />
              </label>
              {items.length > 1 && (
                <button
                  className="small-button danger"
                  type="button"
                  onClick={() =>
                    setItems((current) =>
                      current.filter((entry) => entry.key !== item.key),
                    )
                  }
                >
                  Hapus
                </button>
              )}
            </div>
          ))}
          <button
            className="small-button"
            type="button"
            onClick={() =>
              setItems((current) => [
                ...current,
                createItem(nextItemKey.current++),
              ])
            }
            disabled={productsLoading || products.length === 0}
          >
            + Tambah produk
          </button>
        </fieldset>

        <div className="form-row">
          <label>
            Tanggal pengiriman
            <input
              name="date"
              type="date"
              required
              value={form.date}
              onChange={updateForm}
            />
          </label>
          <label>
            Jam pengiriman
            <input
              name="time"
              type="time"
              required
              value={form.time}
              onChange={updateForm}
            />
          </label>
        </div>

        <label>
          Alamat
          <textarea
            name="address"
            required
            value={form.address}
            onChange={updateForm}
          />
        </label>
        <label>
          Catatan (opsional)
          <textarea name="note" value={form.note} onChange={updateForm} />
        </label>

        {productsLoading && <p role="status">Memuat daftar produk...</p>}
        {productsError && (
          <p className="error-message" role="alert">
            Produk gagal dimuat: {productsError}
          </p>
        )}
        {products.length === 0 && !productsLoading && !productsError && (
          <p className="error-message">Belum ada produk untuk dipesan.</p>
        )}
        {message && (
          <p className="success-message" role="status">
            {message}
          </p>
        )}
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button
          className="button"
          type="submit"
          disabled={saving || productsLoading || products.length === 0}
        >
          {saving ? "Menyimpan..." : "Simpan pesanan"}
        </button>
      </form>

      <h2>Pesanan masuk</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Nomor HP</th>
              <th>Produk</th>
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

                <td>
                  <select
                    value={order.status}
                    onChange={(event) =>
                      changeStatus(order.id, event.target.value)
                    }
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
