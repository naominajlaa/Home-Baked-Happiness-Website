import { Link, NavLink, Outlet } from "react-router-dom";
import { useCart } from "./CartFeature.jsx";

export default function Layout() {
  const { items } = useCart();
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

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
          <NavLink to="/pengiriman">Info</NavLink>
          <NavLink to="/testimoni">Testimoni</NavLink>
          <NavLink to="/kontak">Kontak</NavLink>
        </nav>
        <Link className="nav-order" to="/keranjang">
          Keranjang ({cartCount})
        </Link>
      </header>
      <main>
        <Outlet />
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
