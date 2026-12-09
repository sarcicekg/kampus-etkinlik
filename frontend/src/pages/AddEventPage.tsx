import { useNavigate } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import { useEvents } from "../context/EventsContext";
import type { EventCategory } from "../types/campus-event";
import { inputToApiDate } from "../utils/format-date";

export default function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  return (
    <section>
      <h2 className="bolum-baslik">Yeni Etkinlik Ekle</h2>
      <EventForm
        submitText="Kaydet"
        onSubmit={async (data) => {
          await addEvent({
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
