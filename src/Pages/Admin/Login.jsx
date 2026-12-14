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
        setError("Email atau password salah.");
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
      </form>
    </main>
  );
}
