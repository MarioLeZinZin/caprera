import { hours } from "./site";

const DAY_TO_INDEX: Record<string, number> = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

/** Current weekday (0-6) and minutes-since-midnight in Europe/Paris. */
function parisNow(date: Date): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Paris",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Monday";
  let hh = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  if (hh === 24) hh = 0;
  const mm = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  return { day: DAY_TO_INDEX[weekday] ?? 1, minutes: hh * 60 + mm };
}

function toMinutes(hm: string): number {
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + m;
}

export type OpenStatus = {
  open: boolean;
  /** short human label, e.g. "Ouvert · ferme à 22h30" or "Ferme · ouvre demain 11h" */
  label: string;
};

export function getOpenStatus(date: Date = new Date()): OpenStatus {
  const { day, minutes } = parisNow(date);

  for (const block of hours) {
    const dayNames = block.days as readonly string[];
    const isToday = dayNames.some((d) => DAY_TO_INDEX[d] === day);
    if (!isToday) continue;

    for (const [start, end] of block.slots) {
      const s = toMinutes(start);
      const e = toMinutes(end);
      if (minutes >= s && minutes < e) {
        const endLabel = end.replace(":", "h").replace(/h00$/, "h");
        return { open: true, label: `Ouvert · ferme à ${endLabel}` };
      }
      if (minutes < s) {
        const startLabel = start.replace(":", "h").replace(/h00$/, "h");
        return { open: false, label: `Fermé · ouvre à ${startLabel}` };
      }
    }
  }
  return { open: false, label: "Fermé actuellement" };
}
