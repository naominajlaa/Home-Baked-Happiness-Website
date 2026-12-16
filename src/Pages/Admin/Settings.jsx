import { useEffect, useState } from "react";
import { fetchSettings, saveSettings } from "../../Utils/supabaseApi.js";
import { readData, saveData } from "../../Utils/storage.js";
import { getWhatsAppNumber } from "../../Utils/whatsapp.js";

const defaults = {
  whatsapp: getWhatsAppNumber(),
  address:
    "Jl. Kalimantan I No. 11, Jombang, Ciputat, Tangerang Selatan",
  instagram: "@homebakedhappiness01",
  payment: "Transfer bank, QRIS, dan e-wallet",
};

export default function Settings() {
  const [form, setForm] = useState(() => ({
    ...defaults,
    ...readData("hbh_settings", {}),
  }));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    fetchSettings()
      .then((settings) => {
        if (active) setForm(settings);
      })
      .catch((loadError) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Gagal memuat pengaturan.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const update = (e) =>
    setForm((old) => ({ ...old, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const saved = await saveSettings(form);
      saveData("hbh_settings", saved);
      setForm(saved);
      setMessage("Pengaturan berhasil disimpan.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Gagal menyimpan pengaturan.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="admin-title">
        <h1>Pengaturan Website</h1>
      </div>
      {loading && <p role="status">Memuat pengaturan...</p>}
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
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="success-message" role="status">
            {message}
          </p>
        )}
        <button className="button" disabled={saving || loading}>
          {saving ? "Menyimpan..." : "Simpan Pengaturan"}
        </button>
      </form>
    </>
  );
}
