import { useEffect, useState } from "react";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";
import { useEvents } from "../context/EventsContext";
import type { EventCategory } from "../types/campus-event";

const ALL_CATEGORIES: EventCategory[] = [
  "Seminer",
  "Atölye",
  "Söyleşi",
  "Yarışma",
];

export default function EventsPage() {
  const { events, loading, error, fetchEvents } = useEvents();
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | "">(
    "",
  );

  useEffect(() => {
    fetchEvents({
      search: searchText,
      category: selectedCategory,
    });
  }, [searchText, selectedCategory, fetchEvents]);

  const hasFilter = Boolean(searchText.trim() || selectedCategory);
  const emptyMessage = hasFilter
    ? "Aramanıza uygun etkinlik bulunamadı."
    : "Henüz etkinlik yok.";

  return (
    <section>
      <h2 className="bolum-baslik">Tüm Etkinlikler</h2>

      <EventFilter
        searchText={searchText}
        onSearchChange={setSearchText}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={ALL_CATEGORIES}
      />

      {loading && <p>Yükleniyor...</p>}

      {!loading && error && (
        <p role="alert" className="hata-metni">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          {events.length > 0 && (
            <p style={{ marginBottom: "var(--bosluk-m)", fontWeight: "bold" }}>
              {events.length} etkinlik listeleniyor.
            </p>
          )}
          <EventList events={events} emptyText={emptyMessage} />
        </>
      )}
    </section>
  );
}
