import { useState } from "react";
import { getTestimonials, saveData } from "../Utils/storage";

export default function Testimonials() {
  const [items, setItems] = useState(getTestimonials);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");
  const [saveError, setSaveError] = useState("");
  const visibleItems = items.filter(({ visible }) => visible);

  const submitReview = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) {
      setSaveError("Nama dan ulasan tidak boleh hanya berisi spasi.");
      setFeedback("");
      return;
    }

    const review = {
      id: Date.now(),
      name: trimmedName,
      message: trimmedMessage,
      visible: true,
    };
    const nextItems = [...items, review];

    try {
      saveData("hbh_testimonials", nextItems);
      setItems(nextItems);
      setName("");
      setMessage("");
      setFeedback("Terima kasih! Ulasan kamu sudah ditambahkan.");
      setSaveError("");
    } catch {
      setSaveError("Ulasan belum berhasil disimpan. Silakan coba lagi.");
      setFeedback("");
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
        <button className="button" type="submit">
          Kirim Ulasan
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
        {visibleItems.map((item) => (
          <blockquote key={item.id}>
            <p>“{item.message}”</p>
            <cite>{item.name}</cite>
          </blockquote>
        ))}
      </div>
      {!visibleItems.length && <p>Belum ada testimoni yang ditampilkan.</p>}
    </section>
  );
}
