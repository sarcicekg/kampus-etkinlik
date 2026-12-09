import axios from "axios";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getApiErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setApiError("");

    const found: { email?: string; password?: string } = {};
    if (!email.includes("@")) {
      found.email = "Geçerli bir e-posta adresi girin.";
    }
    if (password.length < 6) {
      found.password = "Şifre en az 6 karakter olmalıdır.";
    }

    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate("/admin");
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setApiError("E-posta ya da şifre hatalı.");
      } else {
        setApiError(getApiErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h2 className="bolum-baslik">Giriş Yap</h2>

      {apiError && (
        <p
          role="alert"
          className="hata-metni"
          style={{ fontWeight: "bold", marginBottom: "1rem" }}
        >
          {apiError}
        </p>
      )}

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="email">E-posta</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ornek@ogrenci.edu.tr"
            aria-invalid={errors.email ? true : undefined}
          />
          {errors.email && <span className="hata-metni">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Şifre</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="En az 6 karakter"
            aria-invalid={errors.password ? true : undefined}
          />
          {errors.password && (
            <span className="hata-metni">{errors.password}</span>
          )}
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Giriş yapılıyor..." : "Giriş Yap"}
        </button>
      </form>

      <div
        style={{
          marginTop: "var(--bosluk-m)",
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        <Link to="/register" className="btn-link">
          Hesabın yok mu? Kayıt ol
        </Link>
        <Link to="/forgot-password" className="btn-link">
          Şifremi unuttum
        </Link>
      </div>
    </section>
  );
}
