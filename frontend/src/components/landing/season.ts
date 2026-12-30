/** New Year badge and gold patterns: 30 December 2026 through 5 January 2027. */
export function isNewYearSeason(date = new Date()) {
  const time = date.getTime();
  const start = Date.parse("2026-12-30T00:00:00Z");
  const end = Date.parse("2027-01-06T00:00:00Z");
  return time >= start && time < end;
}
