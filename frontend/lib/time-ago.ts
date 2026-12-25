const rtf = new Intl.RelativeTimeFormat("de", {
  numeric: "auto",
  style: "short",
});

const UNITS = [
  ["year", 31_536_000],
  ["month", 2_592_000],
  ["week", 604_800],
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
] as const;

export function timeAgo(date: string | Date) {
  const seconds = (Date.now() - new Date(date).getTime()) / 1000;

  for (const [unit, size] of UNITS) {
    if (seconds >= size) return rtf.format(-Math.floor(seconds / size), unit);
  }
  return rtf.format(0, "second");
}
