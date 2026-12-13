export default function Info() {
  return (
    <section className="section page-section">
      <span className="eyebrow">Helpful information</span>
      <h1>Pengiriman & Pembayaran</h1>
      <div className="info-grid">
        <article className="info-card">
          <h2>Pengiriman</h2>
          <ul>
            <li>Area pengiriman dikonfirmasi melalui WhatsApp.</li>
            <li>Estimasi ongkos kirim disesuaikan dengan alamat tujuan.</li>
            <li>Pengambilan sendiri dapat dikoordinasikan dengan admin.</li>
          </ul>
        </article>
        <article className="info-card">
          <h2>Pembayaran</h2>
          <ul>
            <li>Transfer bank.</li>
            <li>QRIS.</li>
            <li>E-wallet.</li>
            <li>Pembayaran dikonfirmasi secara manual oleh admin.</li>
          </ul>
          <p>
            Silakan minta detail pembayaran melalui WhatsApp setelah pesanan
            dikonfirmasi.
          </p>
        </article>
      </div>
    </section>
  );
}
