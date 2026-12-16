import { useEffect, useState } from "react";
import {
  addTestimonial,
  fetchTestimonials,
} from "../Utils/supabaseApi";

export default function Testimonials() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");
  const [saveError, setSaveError] = useState("");
  const visibleItems = items.filter(({ visible }) => visible);

  useEffect(() => {
    let active = true;

    fetchTestimonials(true)
      .then((testimonials) => {
        if (active) setItems(testimonials);
      })
      .catch((error) => {
        if (active) {
          setSaveError(
            error instanceof Error
              ? error.message
              : "Gagal memuat testimoni.",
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

  const submitReview = async (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) {
      setSaveError("Nama dan ulasan tidak boleh hanya berisi spasi.");
      setFeedback("");
      return;
    }

    setSubmitting(true);
    try {
      const review = await addTestimonial({
        name: trimmedName,
        message: trimmedMessage,
      });
      setItems((current) => [review, ...current]);
      setName("");
      setMessage("");
      setFeedback("Terima kasih! Ulasan kamu sudah ditambahkan.");
      setSaveError("");
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Ulasan belum berhasil disimpan. Silakan coba lagi.",
      );
      setFeedback("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section page-section">
      <span className="eyebrow">Customer stories</span>
      <h1>Testimoni Pelanggan</h1>
      <p>Terima kasih telah mempercayakan momen spesial bersama kami.</p>

      <form className="form-card review-form" onSubmit={submitReview}>
        <h2>Tulis Ulasan</h2>
        <label>
          Nama
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={60}
            required
            placeholder="Nama kamu"
          />
        </label>
        <label>
          Ulasan
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={500}
            required
            placeholder="Ceritakan pengalaman kamu..."
          />
        </label>
        <button className="button" type="submit" disabled={submitting}>
          {submitting ? "Mengirim..." : "Kirim Ulasan"}
        </button>
        {feedback && (
          <p className="success-message" role="status">
            {feedback}
          </p>
        )}
        {saveError && (
          <p className="error-message" role="alert">
            {saveError}
          </p>
        )}
      </form>

      <div className="testimonial-grid">
        {loading && <p role="status">Memuat testimoni...</p>}
        {visibleItems.map((item) => (
          <blockquote key={item.id}>
            <p>“{item.message}”</p>
            <cite>{item.name}</cite>
          </blockquote>
        ))}
      </div>
      {!loading && !visibleItems.length && (
        <p>Belum ada testimoni yang ditampilkan.</p>
      )}
    </section>
  );
}
