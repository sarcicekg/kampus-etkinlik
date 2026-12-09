import axios from "axios";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth-service";
import { getApiErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";

interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  password2?: string;
}

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setApiError("");

    const found: RegisterErrors = {};
    if (name.trim().length < 3) {
      found.name = "Ad soyad en az 3 karakter olmalıdır.";
    }
    if (!email.includes("@")) {
      found.email = "Geçerli bir e-posta adresi girin.";
    }
    if (password.length < 6) {
      found.password = "Şifre en az 6 karakter olmalıdır.";
    }
    if (password !== password2) {
      found.password2 = "Şifreler eşleşmiyor.";
    }

    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      await login(email.trim(), password);
      navigate("/admin");
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 409) {
        setApiError("Bu e-posta zaten kayıtlı.");
      } else {
        setApiError(getApiErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h2 className="bolum-baslik">Kayıt Ol</h2>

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
          <label htmlFor="name">Ad Soyad *</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ad Soyad"
            aria-invalid={errors.name ? true : undefined}
          />
          {errors.name && <span className="hata-metni">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">E-posta *</label>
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
          <label htmlFor="password">Şifre *</label>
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

        <div className="form-group">
          <label htmlFor="password2">Şifre (Tekrar) *</label>
          <input
            type="password"
            id="password2"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            placeholder="Şifreyi tekrar girin"
            aria-invalid={errors.password2 ? true : undefined}
          />
          {errors.password2 && (
            <span className="hata-metni">{errors.password2}</span>
          )}
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Kayıt yapılıyor..." : "Kayıt Ol"}
        </button>
      </form>

      <div style={{ marginTop: "var(--bosluk-m)" }}>
        <Link to="/login" className="btn-link">
          Zaten hesabın var mı? Giriş yap
        </Link>
      </div>
    </section>
  );
}
