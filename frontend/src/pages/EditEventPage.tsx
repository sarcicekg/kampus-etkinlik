import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getApiErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import EventForm from "../components/forms/EventForm";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import type { CampusEvent, EventCategory } from "../types/campus-event";
import { apiToInputDate, inputToApiDate } from "../utils/format-date";

export default function EditEventPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { editEvent } = useEvents();
  const navigate = useNavigate();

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
          <Link to="/admin" className="btn-link">
            ← Yönetime dön
          </Link>
        </div>
      </section>
    );
  }

  if (!user || event.owner !== user._id) {
    return (
      <section>
        <p role="alert" className="hata-metni">
          Bu etkinlik size ait değil.
        </p>
        <div style={{ marginTop: "var(--bosluk-m)" }}>
          <Link to="/admin" className="btn-link">
            ← Yönetime dön
          </Link>
        </div>
      </section>
    );
  }

  const formData = {
    title: event.title,
    category: event.category,
    date: apiToInputDate(event.date),
    time: event.time,
    location: event.location,
    capacity: String(event.capacity),
    description: event.description,
    image: event.image || "/afis.svg",
  };

  return (
    <section>
      <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
      <EventForm
        initialData={formData}
        submitText="Güncelle"
        onSubmit={async (data) => {
          await editEvent(event._id, {
            title: data.title.trim(),
            category: data.category as EventCategory,
            date: inputToApiDate(data.date),
            time: data.time,
            location: data.location.trim(),
            capacity: Number(data.capacity),
            description: data.description.trim(),
          });
          navigate("/admin");
        }}
      />
    </section>
  );
}
