/** New Year badge and gold patterns: 31 December 2026 through 5 January 2027. */
export function isNewYearSeason(date = new Date()) {
  if (process.env.NODE_ENV !== "production") return true;
  const time = date.getTime();
  const start = new Date(2026, 11, 31).getTime();
  const end = new Date(2027, 0, 6).getTime();
  return time >= start && time < end;
}
