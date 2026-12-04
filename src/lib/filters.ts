import type { CollegeEvent } from "@/lib/data";

export function filterByCollege(events: CollegeEvent[], college: string) {
  if (!college || college === "All colleges") return events;
  return events.filter(
    (e) => e.college === college || e.scope === "Inter-college",
  );
}

export function byDateAsc(a: CollegeEvent, b: CollegeEvent) {
  return a.date.localeCompare(b.date);
}

export function byDateDesc(a: CollegeEvent, b: CollegeEvent) {
  return b.date.localeCompare(a.date);
}
