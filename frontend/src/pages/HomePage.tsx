import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getApiErrorMessage } from "../api/client";
import { getUpcomingEvents } from "../api/event-service";
import EventList from "../components/events/EventList";
import type { CampusEvent } from "../types/campus-event";

export default function HomePage() {
  const [upcomingEvents, setUpcomingEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    getUpcomingEvents()
      .then((data) => setUpcomingEvents(data))
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h2 className="bolum-baslik">Yaklaşan Etkinlikler</h2>

      {loading && <p>Yükleniyor...</p>}

      {!loading && error && (
        <p role="alert" className="hata-metni">
          {error}
        </p>
      )}

      {!loading && !error && (
        <EventList
          events={upcomingEvents}
          isGrid2
          emptyText="Henüz etkinlik yok."
        />
      )}

      <div style={{ marginTop: "var(--bosluk-m)" }}>
        <Link to="/events" className="btn-link">
          Tüm etkinlikleri gör →
        </Link>
      </div>
    </section>
  );
}
