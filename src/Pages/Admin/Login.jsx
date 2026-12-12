import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const submit = (event) => {
    event.preventDefault();
    // Login demo. Ganti dengan Supabase Auth sebelum dipublikasikan.
    if (email === "naominajlamr@gmail.com" && password === "akusiadminitu") {
      localStorage.setItem("hbh_admin", "true");
      navigate("/admin");
    } else setError("Email atau password demo tidak sesuai.");
  };
  return (
    <main className="login-page">
      <form className="form-card login-card" onSubmit={submit}>
        <span className="eyebrow">Management area</span>
        <h1>Admin Login</h1>
        <p>Masuk untuk mengelola website Home Baked Happiness.</p>
        <label>
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button className="button">Login</button>
        {error && <p className="error-message">{error}</p>}
        <small>Demo: naominajlamr@gmail.com / akusiadminitu</small>
        <a href="/">Kembali ke website</a>
      </form>
    </main>
  );
}
