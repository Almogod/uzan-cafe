import { hours } from "@/data/site";

const TZ = "Asia/Kolkata";

function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Current weekday (0 = Sunday) and minutes past midnight in India. */
export function nowInIndia(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m ? `${hour}:${String(m).padStart(2, "0")} ${suffix}` : `${hour} ${suffix}`;
}

export type OpenStatus = { open: boolean; label: string; today: number };

export function openStatus(date = new Date()): OpenStatus {
  const { day, minutes } = nowInIndia(date);
  const today = hours.find((h) => h.day === day)!;
  const opens = toMinutes(today.open);
  const closes = toMinutes(today.close);
  if (minutes >= opens && minutes < closes) {
    const left = closes - minutes;
    return {
      open: true,
      today: day,
      label: left <= 60 ? `Open · closes at ${formatTime(today.close)}` : `Open now · until ${formatTime(today.close)}`,
    };
  }
  if (minutes < opens) {
    return { open: false, today: day, label: `Closed · opens at ${formatTime(today.open)}` };
  }
  const tomorrow = hours.find((h) => h.day === (day + 1) % 7)!;
  return { open: false, today: day, label: `Closed · opens tomorrow ${formatTime(tomorrow.open)}` };
}

/** Compact summary such as "Mon–Sat 12 PM–10 PM · Sun 11 AM–10 PM". */
export function hoursSummary() {
  const groups: { from: string; to: string; range: string }[] = [];
  for (const h of hours) {
    const range = `${formatTime(h.open)}–${formatTime(h.close)}`;
    const last = groups[groups.length - 1];
    if (last && last.range === range) last.to = h.short;
    else groups.push({ from: h.short, to: h.short, range });
  }
  return groups.map((g) => `${g.from === g.to ? g.from : `${g.from}–${g.to}`} ${g.range}`);
}
