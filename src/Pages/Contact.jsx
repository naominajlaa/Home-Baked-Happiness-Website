export default function Contact() {
  const settings = JSON.parse(localStorage.getItem("hbh_settings") || "{}");
  const phone = settings.whatsapp || "6281234567890";
  return (
    <section className="section page-section">
      <span className="eyebrow">Get in touch</span>
      <h1>Kontak Kami</h1>
      <p>
        Hubungi kami untuk bertanya mengenai menu, harga, ketersediaan, dan
        pemesanan.
      </p>
      <div className="info-grid">
        <article className="info-card">
          <h2>WhatsApp</h2>
          <p>{phone}</p>
          <a
            className="button"
            href={`https://wa.me/${phone}`}
            target="_blank"
            rel="noreferrer"
          >
            Chat WhatsApp
          </a>
        </article>
        <article className="info-card">
          <h2>Alamat</h2>
          <p>
            Jl. Kalimantan I No. 11, Jombang, Ciputat, Tangerang Selatan,
            Banten.
          </p>
          <h3>Jam operasional</h3>
          <p>Hubungi admin untuk informasi jam layanan terbaru.</p>
        </article>
      </div>
      <p className="social-note">
        Instagram: <strong>@homebakedhappiness01</strong>
      </p>
    </section>
  );
}
