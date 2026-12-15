import { useState } from "react";
import { getWhatsAppNumber } from "../../Utils/whatsapp.js";
import { readData } from "../../Utils/storage.js";

export default function Settings() {
  const saved = readData("hbh_settings", {});
  const [form, setForm] = useState({
    whatsapp: getWhatsAppNumber(),
    address:
      saved.address ||
      "Jl. Kalimantan I No. 11, Jombang, Ciputat, Tangerang Selatan",
    instagram: saved.instagram || "@homebakedhappiness01",
    payment: saved.payment || "Transfer bank, QRIS, dan e-wallet",
  });
  const update = (e) =>
    setForm((old) => ({ ...old, [e.target.name]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    localStorage.setItem("hbh_settings", JSON.stringify(form));
    alert("Pengaturan berhasil disimpan.");
  };
  return (
    <>
      <div className="admin-title">
        <h1>Pengaturan Website</h1>
      </div>
      <form className="admin-panel admin-form" onSubmit={submit}>
        <label>
          Nomor WhatsApp (format internasional, tanpa +)
          <input name="whatsapp" value={form.whatsapp} onChange={update} />
        </label>
        <label>
          Alamat
          <textarea name="address" value={form.address} onChange={update} />
        </label>
        <label>
          Instagram
          <input name="instagram" value={form.instagram} onChange={update} />
        </label>
        <label>
          Informasi pembayaran
          <textarea name="payment" value={form.payment} onChange={update} />
        </label>
        <button className="button">Simpan Pengaturan</button>
      </form>
    </>
  );
}
