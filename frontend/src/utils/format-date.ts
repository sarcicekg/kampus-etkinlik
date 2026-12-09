const AYLAR = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
];

// API ("15-10-2026") -> <input type="date"> ("2026-10-15")
export function apiToInputDate(apiDate: string): string {
  if (!apiDate) return "";
  const parts = apiDate.split("-");
  if (parts.length !== 3) return apiDate;
  if (parts[0].length === 4) return apiDate; // Zaten YYYY-AA-GG
  const [gun, ay, yil] = parts;
  return `${yil}-${ay}-${gun}`;
}

// <input type="date"> ("2026-10-15") -> API ("15-10-2026")
export function inputToApiDate(inputDate: string): string {
  if (!inputDate) return "";
  const parts = inputDate.split("-");
  if (parts.length !== 3) return inputDate;
  if (parts[2].length === 4) return inputDate; // Zaten GG-AA-YYYY
  const [yil, ay, gun] = parts;
  return `${gun}-${ay}-${yil}`;
}

// Ekranda gösterim: "15-10-2026" -> "15 Ekim 2026"
export function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;

  const [gun, ay, yil] =
    parts[0].length === 4 ? [parts[2], parts[1], parts[0]] : parts;

  const ayAdi = AYLAR[Number(ay) - 1];
  if (!ayAdi) return dateStr;
  return `${Number(gun)} ${ayAdi} ${yil}`;
}
