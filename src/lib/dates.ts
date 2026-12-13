/**
 * Time-zone-aware date utilities, with no dependencies.
 *
 * Frontmatter dates arrive either as UTC `Date`s (the YAML parser treats full
 * timestamps such as `2026-12-12` as UTC) or as strings (`2026-12-12T09:00`,
 * without seconds). Both are read as wall-clock time in the post's or the
 * site's time zone.
 */

/** Offset (ms) of `timeZone` from UTC at the given instant. */
function zoneOffset(instant: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(instant));
  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);
  const asUTC = Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    get("hour"),
    get("minute"),
    get("second"),
  );
  return asUTC - (instant - (instant % 1000));
}

/**
 * Takes the UTC components of `wallClock` as wall-clock time in `timeZone` and
 * returns the corresponding real instant.
 */
export function wallClockToInstant(wallClock: Date, timeZone: string): Date {
  const guess = wallClock.getTime();
  let result = guess - zoneOffset(guess, timeZone);
  // Second pass in case the offset changes (daylight saving time).
  result = guess - zoneOffset(result, timeZone);
  return new Date(result);
}

const HAS_OFFSET = /(?:Z|[+-]\d{2}:?\d{2})$/i;
const LOCAL_DATETIME =
  /^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)?$/;

/**
 * Converts a frontmatter date into an instant:
 * - string with an explicit offset ("…+02:00", "…Z"): kept as is;
 * - string without an offset ("2026-08-03T18:30"): wall-clock time in `timeZone`;
 * - `Date` (already converted to UTC by the YAML parser): wall-clock time in `timeZone`.
 */
export function frontmatterDateToInstant(
  value: Date | string,
  timeZone: string,
): Date {
  if (value instanceof Date) return wallClockToInstant(value, timeZone);
  const text = value.trim();
  if (HAS_OFFSET.test(text)) return new Date(text);
  if (LOCAL_DATETIME.test(text)) {
    const iso = text.replace(" ", "T");
    return wallClockToInstant(
      new Date(iso.length === 10 ? `${iso}T00:00:00Z` : `${iso}Z`),
      timeZone,
    );
  }
  return new Date(Number.NaN);
}

/** Localized long date in the given time zone. */
export function formatDateInZone(
  date: Date,
  locale: string,
  timeZone: string,
): string {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone,
  }).format(date);
}

/** Year and month (1–12) of an instant in the given time zone. */
export function yearMonthInZone(
  date: Date,
  timeZone: string,
): { year: number; month: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
  }).formatToParts(date);
  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);
  return { year: get("year"), month: get("month") };
}

/** Day of the month of an instant in the given time zone. */
export function dayInZone(date: Date, timeZone: string): number {
  return Number(
    new Intl.DateTimeFormat("en-US", { timeZone, day: "numeric" }).format(date),
  );
}
