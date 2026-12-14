import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "../Utils/supabase";
import { checkoutOrder } from "../Utils/supabaseApi";

export default function Order() {
  const [params] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    product: "",
    quantity: 1,
    date: "",
    time: "",
    address: "",
    note: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("available", true);

      if (error) {
        setError(error.message);
        return;
      }

      setProducts(data || []);

      const requested = params.get("produk");
      if (requested) {
        const found = data.find((p) => p.name === requested);
        if (found) {
          setForm((old) => ({ ...old, product: String(found.id) }));
        }
      }
    }

    load();
  }, []);

  const selected = products.find((p) => String(p.id) === form.product);

  const total = selected ? selected.price * Number(form.quantity) : 0;

  const update = (e) => {
    setForm((old) => ({
      ...old,
      [e.target.name]: e.target.value,
    }));
  };

  async function submit(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!selected) {
      setError("Silakan pilih produk.");
      return;
    }

    if (Number(form.quantity) > selected.stock) {
      setError("Stok produk tidak mencukupi.");
      return;
    }

    try {
      const id = await checkoutOrder(
        {
          name: form.name,
          phone: form.phone,
          email: form.email,
          address: form.address,
          date: form.date,
          time: form.time,
          note: form.note,
        },
        [
          {
            product: selected,
            quantity: Number(form.quantity),
          },
        ],
      );

      setMessage("Pesanan berhasil! Nomor pesanan: " + id);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="section page-section narrow">
      <h1>Form Pemesanan</h1>

      <form className="form-card" onSubmit={submit}>
        <label>Nama Lengkap</label>
        <input name="name" required value={form.name} onChange={update} />

        <label>Nomor WhatsApp</label>
        <input
          name="phone"
          type="tel"
          required
          value={form.phone}
          onChange={update}
        />

        <label>Email (Opsional)</label>
        <input name="email" type="email" value={form.email} onChange={update} />

        <label>Pilih Produk</label>
        <select name="product" required value={form.product} onChange={update}>
          <option value="">Pilih produk</option>

          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} - Rp {Number(p.price).toLocaleString("id-ID")}
            </option>
          ))}
        </select>

        <label>Jumlah</label>
        <input
          name="quantity"
          type="number"
          min="1"
          required
          value={form.quantity}
          onChange={update}
        />

        <label>Tanggal Pengiriman</label>
        <input
          name="date"
          type="date"
          required
          value={form.date}
          onChange={update}
        />

        <label>Jam Pengiriman</label>
        <input
          name="time"
          type="time"
          required
          value={form.time}
          onChange={update}
        />

        <label>Alamat</label>
        <textarea
          name="address"
          required
          value={form.address}
          onChange={update}
        />

        <label>Catatan</label>
        <textarea name="note" value={form.note} onChange={update} />

        <h3>Total: Rp {Number(total).toLocaleString("id-ID")}</h3>

        <button className="button" type="submit">
          Kirim Pesanan
        </button>

        {message && <p className="success-message">{message}</p>}

        {error && <p className="error-message">{error}</p>}
      </form>
    </section>
  );
}
