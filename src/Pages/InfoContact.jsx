import {
  DEFAULT_WHATSAPP_NUMBER,
  getWhatsAppNumber,
  getWhatsAppUrl,
} from "../Utils/whatsapp";
import { readData } from "../Utils/storage.js";

const defaults = {
  whatsapp: DEFAULT_WHATSAPP_NUMBER,
  address: "Jl. Kalimantan I No. 11, Jombang, Ciputat, Tangerang Selatan",
  instagram: "@homebakedhappiness01",
  payment: "Transfer bank, QRIS, dan e-wallet",
};

export default function InfoContact() {
  const settings = { ...defaults, ...readData("hbh_settings", {}) };
  settings.whatsapp = getWhatsAppNumber();
  const instagramHandle = settings.instagram.replace(/^@/, "");

  return (
    <section className="section page-section">
      <span className="eyebrow">Helpful information</span>
      <h1>Info & Kontak</h1>
      <p>
        Informasi pengiriman, pembayaran, dan cara menghubungi Home Baked
        Happiness.
      </p>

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
          <p>{settings.payment}</p>
          <p>
            Silakan minta detail pembayaran melalui WhatsApp setelah pesanan
            dikonfirmasi. Pembayaran dikonfirmasi secara manual oleh admin.
          </p>
        </article>
      </div>

      <h2>Hubungi Kami</h2>
      <div className="info-grid">
        <article className="info-card">
          <h2>WhatsApp</h2>
          <p>{settings.whatsapp}</p>
          <a
            className="button"
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
          >
            Chat WhatsApp
          </a>
        </article>
        <article className="info-card">
          <h2>Alamat & Media Sosial</h2>
          <p>{settings.address}</p>
          <p>
            Instagram:{" "}
            <a
              className="text-link"
              href={`https://instagram.com/${instagramHandle}`}
              target="_blank"
              rel="noreferrer"
            >
              {settings.instagram}
            </a>
          </p>
          <h3>Jam operasional</h3>
          <p>Hubungi admin untuk informasi jam layanan terbaru.</p>
        </article>
      </div>
    </section>
  );
}
