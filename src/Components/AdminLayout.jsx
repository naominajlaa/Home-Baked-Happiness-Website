import { NavLink, Outlet, useNavigate } from "react-router-dom";

export default function AdminLayout() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("hbh_admin");
    navigate("/admin/login");
  };
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <h2>HBH Admin</h2>
        <NavLink to="/admin">Ringkasan</NavLink>
        <NavLink to="/admin/produk">Produk</NavLink>
        <NavLink to="/admin/pesanan">Pesanan</NavLink>
        <NavLink to="/admin/edisi">Edisi</NavLink>
        <NavLink to="/admin/testimoni">Testimoni</NavLink>
        <NavLink to="/admin/pengaturan">Pengaturan</NavLink>
        <button className="button button-light" onClick={logout}>
          Logout
        </button>
      </aside>
      <section className="admin-content">
        <Outlet />
      </section>
    </div>
  );
}
