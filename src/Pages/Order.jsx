import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts, getOrders, saveData } from "../Utils/storage";

export default function Order() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    organization: "",
    phone: "",
    product: params.get("produk") || "",
    quantity: 1,
    date: "",
    time: "",
    address: "",
    note: "",
  });
  const [message, setMessage] = useState("");
  const products = getProducts().filter((item) => item.available);
  const selected = products.find((item) => item.name === form.product);
  const total = selected ? selected.price * Number(form.quantity) : 0;
  const update = (event) =>
    setForm((old) => ({ ...old, [event.target.name]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    if (!form.product)
      return setMessage("Silakan pilih produk terlebih dahulu.");
    const order = {
      ...form,
      id: Date.now(),
      total,
      status: "Menunggu konfirmasi",
      payment: "Belum dibayar",
      createdAt: new Date().toISOString(),
    };
    saveData("hbh_orders", [...getOrders(), order]);
    const settings = JSON.parse(localStorage.getItem("hbh_settings") || "{}");
    const phone = settings.whatsapp || "6281234567890";
    const text = encodeURIComponent(
      `Halo Home Baked Happiness, saya ingin memesan:\nNama: ${form.name}\nProduk: ${form.product}\nJumlah: ${form.quantity}\nTanggal: ${form.date} ${form.time}\nAlamat: ${form.address}\nCatatan: ${form.note}`,
    );
    setMessage(
      "Pesanan tersimpan pada perangkat ini. WhatsApp akan dibuka untuk mengirim ringkasan pesanan.",
    );
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  };
  return (
    <section className="section page-section narrow">
      <span className="eyebrow">Order form</span>
      <h1>Form Pemesanan</h1>
      <p>
        Lengkapi informasi berikut. Admin akan mengonfirmasi ketersediaan dan
        detail pesanan.
      </p>
      <form className="form-card" onSubmit={submit}>
        <label>
          Nama lengkap
          <input name="name" required value={form.name} onChange={update} />
        </label>
        <label>
          Nama kantor / instansi (opsional)
          <input
            name="organization"
            value={form.organization}
            onChange={update}
          />
        </label>
        <label>
          Nomor WhatsApp
          <input
            name="phone"
            required
            type="tel"
            value={form.phone}
            onChange={update}
          />
        </label>
        <label>
          Produk
          <select
            name="product"
            required
            value={form.product}
            onChange={update}
          >
            <option value="">Pilih produk</option>
            {products.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Jumlah porsi / produk
          <input
            name="quantity"
            type="number"
            min="1"
            required
            value={form.quantity}
            onChange={update}
          />
        </label>
        <div className="form-row">
          <label>
            Tanggal pengiriman / pengambilan
            <input
              name="date"
              type="date"
              required
              value={form.date}
              onChange={update}
            />
          </label>
          <label>
            Jam
            <input
              name="time"
              type="time"
              required
              value={form.time}
              onChange={update}
            />
          </label>
        </div>
        <label>
          Alamat pengiriman / lokasi pengambilan
          <textarea
            name="address"
            required
            value={form.address}
            onChange={update}
          />
        </label>
        <label>
          Catatan tambahan
          <textarea name="note" value={form.note} onChange={update} />
        </label>
        <button className="button" type="submit">
          Kirim Pesanan
        </button>
        {message && (
          <p role="status" className="success-message">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
