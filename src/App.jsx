import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Layout from "./Components/Layout.jsx";
import AdminLayout from "./Components/AdminLayout.jsx";
import { CartProvider } from "./Components/CartFeature.jsx";
import { ProductsProvider } from "./Utils/ProductsContext.jsx";
import { supabase } from "./lib/supabaseClient.js";
import Home from "./Pages/Home.jsx";
import Catalog from "./Pages/Catalog.jsx";
import ProductDetail from "./Pages/ProductDetail.jsx";
import Cart from "./Pages/Cart.jsx";
import Editions from "./Pages/Edition.jsx";
import InfoContact from "./Pages/InfoContact.jsx";
import Testimonials from "./Pages/Testimonial.jsx";
import About from "./Pages/About.jsx";
import Login from "./Pages/Admin/Login.jsx";
import Dashboard from "./Pages/Admin/Dashboard.jsx";
import Products from "./Pages/Admin/Products.jsx";
import Orders from "./Pages/Admin/Orders.jsx";
import ManageEditions from "./Pages/Admin/Editions.jsx";
import ManageTestimonials from "./Pages/Admin/Testimonials.jsx";
import Settings from "./Pages/Admin/Settings.jsx";

const ADMIN_EMAIL = "naominajlamr@gmail.com";

function ProtectedAdmin() {
  const navigate = useNavigate();
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    let active = true;

    const checkAdminSession = async () => {
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) throw error;

        if (session?.user.email?.toLowerCase() !== ADMIN_EMAIL) {
          if (session) {
            const { error: signOutError } = await supabase.auth.signOut();
            if (signOutError) throw signOutError;
          }
          if (active) navigate("/admin/login", { replace: true });
          return;
        }

        if (active) setAuthorized(true);
      } catch (error) {
        console.error("Failed to verify admin session:", error);
        if (active) {
          setAuthError(
            "Sesi admin tidak dapat diverifikasi. Coba muat ulang halaman.",
          );
        }
      } finally {
        if (active) setChecking(false);
      }
    };

    checkAdminSession();
    return () => {
      active = false;
    };
  }, [navigate]);

  if (checking) return null;
  if (authError) return <p role="alert">{authError}</p>;
  return authorized ? <AdminLayout /> : null;
}

export default function App() {
  return (
    <ProductsProvider>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/katalog" element={<Catalog />} />
            <Route path="/produk/:id" element={<ProductDetail />} />
            <Route path="/keranjang" element={<Cart />} />
            <Route
              path="/pesan"
              element={<Navigate to="/keranjang" replace />}
            />
            <Route path="/edisi" element={<Editions />} />
            <Route path="/info-kontak" element={<InfoContact />} />
            <Route
              path="/pengiriman"
              element={<Navigate to="/info-kontak" replace />}
            />
            <Route path="/testimoni" element={<Testimonials />} />
            <Route path="/tentang" element={<About />} />
            <Route
              path="/kontak"
              element={<Navigate to="/info-kontak" replace />}
            />
          </Route>
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<ProtectedAdmin />}>
            <Route index element={<Dashboard />} />
            <Route path="produk" element={<Products />} />
            <Route path="pesanan" element={<Orders />} />
            <Route path="edisi" element={<ManageEditions />} />
            <Route path="testimoni" element={<ManageTestimonials />} />
            <Route path="pengaturan" element={<Settings />} />
          </Route>
          <Route
            path="*"
            element={
              <div className="not-found">
                <h1>404</h1>
                <p>Halaman tidak ditemukan.</p>
                <a href="/">Kembali ke beranda</a>
              </div>
            }
          />
        </Routes>
      </CartProvider>
    </ProductsProvider>
  );
}
