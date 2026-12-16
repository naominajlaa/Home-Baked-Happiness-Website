import { useEffect, useState } from "react";
import {
  DEFAULT_WHATSAPP_NUMBER,
  getWhatsAppUrl,
} from "../Utils/whatsapp";
import { fetchSettings } from "../Utils/supabaseApi.js";

const defaults = {
  whatsapp: DEFAULT_WHATSAPP_NUMBER,
  address: "Jl. Kalimantan I No. 11, Jombang, Ciputat, Tangerang Selatan",
  instagram: "@homebakedhappiness01",
  payment: "Transfer bank, QRIS, dan e-wallet",
};

export default function InfoContact() {
  const [settings, setSettings] = useState(defaults);
  const [error, setError] = useState("");
  const instagramHandle = settings.instagram.replace(/^@/, "");

  useEffect(() => {
    let active = true;

    fetchSettings()
      .then((savedSettings) => {
        if (active) setSettings(savedSettings);
      })
      .catch((loadError) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Gagal memuat pengaturan website.",
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="section page-section">
      <span className="eyebrow">Helpful information</span>
      <h1>Info & Kontak</h1>
      <p>
        Informasi pengiriman, pembayaran, dan cara menghubungi Home Baked
        Happiness.
      </p>
      {error && (
        <p className="error-message" role="alert">
          Pengaturan dari Supabase gagal dimuat: {error}
        </p>
      )}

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
            href={getWhatsAppUrl(undefined, settings.whatsapp)}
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
