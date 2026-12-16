import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useCart } from "./CartFeature.jsx";
import { fetchSettings } from "../Utils/supabaseApi.js";
import { saveData } from "../Utils/storage.js";
import { getWhatsAppNumber } from "../Utils/whatsapp.js";

export default function Layout() {
  const { items } = useCart();
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);
  const [whatsappNumber, setWhatsappNumber] = useState(getWhatsAppNumber());

  useEffect(() => {
    fetchSettings()
      .then((settings) => {
        saveData("hbh_settings", settings);
        setWhatsappNumber(settings.whatsapp);
      })
      .catch((error) =>
        console.error("Failed to load website settings from Supabase:", error),
      );
  }, []);

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/">
          Home Baked <span>Happiness</span>
        </Link>
        <nav aria-label="Navigasi utama">
          <NavLink to="/">Beranda</NavLink>
          <NavLink to="/katalog">Katalog</NavLink>
          <NavLink to="/edisi">Edisi Spesial</NavLink>
          <NavLink to="/info-kontak">Info & Kontak</NavLink>
          <NavLink to="/testimoni">Testimoni</NavLink>
        </nav>
        <Link className="nav-order" to="/keranjang">
          Keranjang ({cartCount})
        </Link>
      </header>
      <main>
        <Outlet context={{ whatsappNumber }} />
      </main>
      <footer className="site-footer">
        <div>
          <strong>Home Baked Happiness</strong>
          <p>Made with love, served with happiness.</p>
        </div>
        <p>© {new Date().getFullYear()} Home Baked Happiness</p>
      </footer>
    </>
  );
}
