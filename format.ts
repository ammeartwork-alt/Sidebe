export function timeAgo(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const seconds = Math.max(1, Math.floor((Date.now() - d.getTime()) / 1000));
  const units: [number, string][] = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.35, "week"],
    [12, "month"],
    [Number.POSITIVE_INFINITY, "year"],
  ];
  let value = seconds;
  let label = "second";
  for (const [step, name] of units) {
    if (value < step) {
      label = name;
      break;
    }
    value = value / step;
    label = name;
  }
  const rounded = Math.floor(value);
  return `${rounded} ${label}${rounded === 1 ? "" : "s"} ago`;
}
