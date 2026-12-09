import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navigation() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="menu" style={{ marginTop: "var(--bosluk-m)" }}>
      <ul>
        <li>
          <NavLink to="/" end>
            Ana Sayfa
          </NavLink>
        </li>
        <li>
          <NavLink to="/events">Etkinlikler</NavLink>
        </li>

        {user ? (
          <>
            <li>
              <NavLink to="/admin">Yönetim</NavLink>
            </li>
            <li>
              <span>{user.name}</span>
            </li>
            <li>
              <button type="button" onClick={handleLogout}>
                Çıkış
              </button>
            </li>
          </>
        ) : (
          !loading && (
            <>
              <li>
                <NavLink to="/login">Giriş</NavLink>
              </li>
              <li>
                <NavLink to="/register">Kayıt</NavLink>
              </li>
            </>
          )
        )}
      </ul>
    </nav>
  );
}

export default Navigation;
