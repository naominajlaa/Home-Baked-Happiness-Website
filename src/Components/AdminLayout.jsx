import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient.js";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");
  const logout = async () => {
    setLogoutError("");
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      navigate("/admin/login", { replace: true });
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : "Gagal keluar dari akun.",
      );
    }
  };
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <h2>HBH Admin</h2>
        <NavLink to="/admin" end>
          Ringkasan
        </NavLink>
        <NavLink to="/admin/produk">Produk</NavLink>
        <NavLink to="/admin/pesanan">Pesanan</NavLink>
        <NavLink to="/admin/edisi">Edisi</NavLink>
        <NavLink to="/admin/testimoni">Testimoni</NavLink>
        <NavLink to="/admin/pengaturan">Pengaturan</NavLink>
        <button className="button button-light" onClick={logout}>
          Logout
        </button>
        {logoutError && <p role="alert">{logoutError}</p>}
      </aside>
      <section className="admin-content">
        <Outlet />
      </section>
    </div>
  );
}
