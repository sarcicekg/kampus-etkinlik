import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getApiErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import EventDetail from "../components/events/EventDetail";
import type { CampusEvent } from "../types/campus-event";

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("Kayıt bulunamadı.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    getEventById(id)
      .then((data) => setEvent(data))
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <section>
        <p>Yükleniyor...</p>
      </section>
    );
  }

  if (error || !event) {
    return (
      <section>
        <p role="alert" className="hata-metni">
          {error || "Kayıt bulunamadı."}
        </p>
        <div style={{ marginTop: "var(--bosluk-m)" }}>
          <Link to="/events" className="btn-link">
            ← Listeye dön
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2 className="bolum-baslik">{event.title}</h2>
      <EventDetail event={event} />
    </section>
  );
}
