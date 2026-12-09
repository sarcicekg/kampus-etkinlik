import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getApiErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import { formatDate } from "../utils/format-date";

export default function AdminPage() {
  const { user } = useAuth();
  const { events, loading, error, fetchEvents, removeEvent } = useEvents();
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  async function handleDelete(id: string, title: string) {
    if (
      !window.confirm(
        `"${title}" etkinliğini silmek istediğinize emin misiniz?`,
      )
    ) {
      return;
    }

    setActionError("");
    try {
      await removeEvent(id);
    } catch (err) {
      setActionError(getApiErrorMessage(err));
    }
  }

  return (
    <section>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "var(--bosluk-m)",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <h2 className="bolum-baslik" style={{ margin: 0 }}>
          Etkinlik Yönetimi
        </h2>
        <Link to="/admin/new" className="btn-detay">
          + Yeni Etkinlik
        </Link>
      </div>

      {actionError && (
        <p
          role="alert"
          className="hata-metni"
          style={{ fontWeight: "bold", marginBottom: "1rem" }}
        >
          {actionError}
        </p>
      )}

      {loading && <p>Yükleniyor...</p>}

      {!loading && error && (
        <p role="alert" className="hata-metni">
          {error}
        </p>
      )}

      {!loading && !error && events.length === 0 && <p>Henüz etkinlik yok.</p>}

      {!loading && !error && events.length > 0 && (
        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => {
              const isOwner = Boolean(user && event.owner === user._id);

              return (
                <tr key={event._id}>
                  <td data-baslik="Etkinlik">{event.title}</td>
                  <td data-baslik="Tarih">{formatDate(event.date)}</td>
                  <td data-baslik="Kategori">{event.category}</td>
                  <td data-baslik="İşlemler" className="islemler">
                    {isOwner ? (
                      <>
                        <Link
                          to={`/admin/${event._id}/edit`}
                          className="btn-link"
                        >
                          Düzenle
                        </Link>
                        <button
                          type="button"
                          className="btn-sil"
                          onClick={() => handleDelete(event._id, event.title)}
                        >
                          Sil
                        </button>
                      </>
                    ) : (
                      <span>Başkasına ait</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}
