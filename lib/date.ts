// Định dạng ngày thủ công, tất định — KHÔNG dùng Intl/Date theo múi giờ runtime,
// nên SSR và client luôn khớp (tránh hydration mismatch).

const WEEKDAYS_VI = [
  "Chủ Nhật",
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy",
];

export function parseDateParts(value: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(value || "");
  if (!m) return null;
  return {
    y: +m[1],
    mo: +m[2],
    d: +m[3],
    h: m[4] ? +m[4] : 0,
    mi: m[5] ? +m[5] : 0,
  };
}

export function weekdayVi(y: number, mo: number, d: number) {
  // Date.UTC không phụ thuộc múi giờ -> getUTCDay tất định.
  return WEEKDAYS_VI[new Date(Date.UTC(y, mo - 1, d)).getUTCDay()];
}

export function formatDateTime(value: string) {
  const p = parseDateParts(value);
  if (!p)
    return {
      time: "",
      date: "",
      weekday: "",
      day: "",
      month: "",
      year: "",
      monthYear: "",
    };
  const time = `${String(p.h).padStart(2, "0")}:${String(p.mi).padStart(2, "0")}`;
  const weekday = weekdayVi(p.y, p.mo, p.d);
  const date = `${weekday}, ${p.d} tháng ${p.mo}, ${p.y}`;
  return {
    time,
    date,
    weekday,
    day: String(p.d),
    month: String(p.mo),
    year: String(p.y),
    monthYear: `Tháng ${p.mo} · ${p.y}`,
  };
}

export function formatDeadline(value: string) {
  const p = parseDateParts(value);
  if (!p) return "";
  return `${p.d} tháng ${p.mo}, ${p.y}`;
}
