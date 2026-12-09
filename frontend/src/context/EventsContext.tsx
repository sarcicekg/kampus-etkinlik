import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { getApiErrorMessage } from "../api/client";
import {
  createEvent,
  deleteEvent,
  getEvents,
  updateEvent,
  type EventQueryParams,
} from "../api/event-service";
import type { CampusEvent, EventPayload } from "../types/campus-event";

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  fetchEvents: (params?: EventQueryParams) => Promise<void>;
  addEvent: (payload: EventPayload) => Promise<CampusEvent>;
  editEvent: (
    id: string,
    payload: Partial<EventPayload>,
  ) => Promise<CampusEvent>;
  removeEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | undefined>(undefined);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchEvents = useCallback(async (params?: EventQueryParams) => {
    setLoading(true);
    setError("");
    try {
      const data = await getEvents(params);
      setEvents(data);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  async function addEvent(payload: EventPayload): Promise<CampusEvent> {
    const created = await createEvent(payload);
    setEvents((prev) => [...prev, created]);
    return created;
  }

  async function editEvent(
    id: string,
    payload: Partial<EventPayload>,
  ): Promise<CampusEvent> {
    const updated = await updateEvent(id, payload);
    setEvents((prev) => prev.map((item) => (item._id === id ? updated : item)));
    return updated;
  }

  async function removeEvent(id: string): Promise<void> {
    await deleteEvent(id);
    setEvents((prev) => prev.filter((item) => item._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{
        events,
        loading,
        error,
        fetchEvents,
        addEvent,
        editEvent,
        removeEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents(): EventsContextValue {
  const ctx = useContext(EventsContext);
  if (!ctx) {
    throw new Error("useEvents must be used within an EventsProvider");
  }
  return ctx;
}
