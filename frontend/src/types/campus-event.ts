export type EventCategory = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";
export type Category = EventCategory;

export interface CampusEvent {
  _id: string;
  title: string;
  category: EventCategory;
  capacity: number;
  date: string; // API biçimi: "GG-AA-YYYY"
  time: string;
  location: string;
  description: string;
  image?: string;
  owner: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface EventPayload {
  title: string;
  category: EventCategory;
  capacity: number;
  date: string; // API biçimi: "GG-AA-YYYY"
  time: string;
  location: string;
  description: string;
}

export interface EventFormData {
  title: string;
  category: EventCategory | "";
  date: string; // Input biçimi: "YYYY-AA-GG"
  time: string;
  location: string;
  capacity: string;
  description: string;
  image?: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
}
