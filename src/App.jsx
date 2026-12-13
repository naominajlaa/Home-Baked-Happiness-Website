import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./Components/Layout.jsx";
import AdminLayout from "./Components/AdminLayout.jsx";
import { CartProvider } from "./Components/CartFeature.jsx";
import Home from "./Pages/Home.jsx";
import Catalog from "./Pages/Catalog.jsx";
import ProductDetail from "./Pages/ProductDetail.jsx";
import Cart from "./Pages/Cart.jsx";
import Editions from "./Pages/Edition.jsx";
import Info from "./Pages/Info.jsx";
import Testimonials from "./Pages/Testimonial.jsx";
import About from "./Pages/About.jsx";
import Contact from "./Pages/Contact.jsx";
import Login from "./Pages/Admin/Login.jsx";
import Dashboard from "./Pages/Admin/Dashboard.jsx";
import Products from "./Pages/Admin/Products.jsx";
import Orders from "./Pages/Admin/Orders.jsx";
import ManageEditions from "./Pages/Admin/Editions.jsx";
import ManageTestimonials from "./Pages/Admin/Testimonials.jsx";
import Settings from "./Pages/Admin/Settings.jsx";

function ProtectedAdmin() {
  return localStorage.getItem("hbh_admin") ? (
    <AdminLayout />
  ) : (
    <Navigate to="/admin/login" replace />
  );
}

export default function App() {
  return (
    <CartProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/katalog" element={<Catalog />} />
          <Route path="/produk/:id" element={<ProductDetail />} />
          <Route path="/keranjang" element={<Cart />} />
          <Route path="/pesan" element={<Navigate to="/keranjang" replace />} />
          <Route path="/edisi" element={<Editions />} />
          <Route path="/pengiriman" element={<Info />} />
          <Route path="/testimoni" element={<Testimonials />} />
          <Route path="/tentang" element={<About />} />
          <Route path="/kontak" element={<Contact />} />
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
  );
}
