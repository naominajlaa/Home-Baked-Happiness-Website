import { useEffect, useState } from "react";
import {
  addTestimonial,
  deleteTestimonial,
  fetchTestimonials,
  updateTestimonialVisibility,
} from "../../Utils/supabaseApi";

export default function ManageTestimonials() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadTestimonials() {
    setLoading(true);
    setError("");

    try {
      setItems(await fetchTestimonials());
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Gagal memuat testimoni.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTestimonials();
  }, []);

  const add = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const item = await addTestimonial({ name, message });
      setItems((current) => [item, ...current]);
      setName("");
      setMessage("");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Gagal menambahkan testimoni.",
      );
    } finally {
      setSaving(false);
    }
  };

  async function setVisibility(item, visible) {
    setError("");
    try {
      await updateTestimonialVisibility(item.id, visible);
      setItems((current) =>
        current.map((entry) =>
          entry.id === item.id ? { ...entry, visible } : entry,
        ),
      );
    } catch (updateError) {
      setError(
        updateError instanceof Error
          ? updateError.message
          : "Gagal mengubah status testimoni.",
      );
    }
  }

  async function remove(item) {
    setError("");
    try {
      await deleteTestimonial(item.id);
      setItems((current) => current.filter((entry) => entry.id !== item.id));
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Gagal menghapus testimoni.",
      );
    }
  };

  return (
    <>
      <div className="admin-title">
        <h1>Kelola Testimoni</h1>
      </div>
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
      <form className="admin-panel admin-form" onSubmit={add}>
        <h2>Tambah Testimoni</h2>
        <label>
          Nama pelanggan
          <input
            value={name}
            required
            maxLength={60}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Ulasan
          <textarea
            value={message}
            required
            maxLength={500}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
        <button className="button" disabled={saving}>
          {saving ? "Menyimpan..." : "Tambah"}
        </button>
      </form>
      {loading ? (
        <p role="status">Memuat testimoni...</p>
      ) : (
        <div className="admin-list">
          {items.map((item) => (
            <article className="admin-panel" key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.message}</p>
              <label>
                <input
                  type="checkbox"
                  checked={item.visible}
                  onChange={(e) => setVisibility(item, e.target.checked)}
                />{" "}
                Tampilkan di website
              </label>
              <button
                className="small-button danger"
                onClick={() => remove(item)}
              >
                Hapus
              </button>
            </article>
          ))}
          {!items.length && <p>Belum ada testimoni.</p>}
        </div>
      )}
    </>
  );
}
