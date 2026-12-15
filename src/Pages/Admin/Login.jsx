import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient.js";

const ADMIN_EMAIL = "naominajlamr@gmail.com";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail !== ADMIN_EMAIL) {
      setError("Email ini tidak memiliki akses admin.");
      return;
    }

    try {
      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email: normalizedEmail,
          password,
        });

      if (signInError) {
        if (signInError.code === "email_not_confirmed") {
          setError(
            "Email akun belum dikonfirmasi. Konfirmasi akun di Supabase Authentication → Users.",
          );
        } else if (signInError.code === "invalid_credentials") {
          setError(
            "Supabase menolak email/password. Pastikan user dibuat di proyek flgcvluuesxyojyhvslp, lalu reset password di Authentication → Users.",
          );
        } else {
          setError(`Login Supabase gagal: ${signInError.message}`);
        }
        return;
      }

      if (data.user?.email?.toLowerCase() !== ADMIN_EMAIL) {
        const { error: signOutError } = await supabase.auth.signOut();
        if (signOutError) throw signOutError;
        setError("Akun ini tidak memiliki akses admin.");
        return;
      }

      navigate("/admin", { replace: true });
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? `Login gagal: ${loginError.message}`
          : "Login gagal. Silakan coba lagi.",
      );
    }
  };

  return (
    <main className="login-page">
      <form className="form-card login-card" onSubmit={handleSubmit}>
        <span className="eyebrow">Management area</span>
        <h1>Admin Login</h1>
        <p>Masuk untuk mengelola website Home Baked Happiness.</p>
        <label>
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        <button className="button" type="submit">
          Login
        </button>
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}
        <a href="/">Kembali ke website</a>
        {new URLSearchParams(window.location.search).get("app") === "admin" ? (
          <p>Tekan Install di browser untuk memasang aplikasi Admin.</p>
        ) : (
          <a href="/admin-app">Buka aplikasi Admin untuk dipasang</a>
        )}
      </form>
    </main>
  );
}
