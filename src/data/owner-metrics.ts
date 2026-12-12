import type { Metric } from "../lib/types";

/**
 * OWNER TO CONFIRM BEFORE GOING LIVE
 * -----------------------------------
 * These figures are realistic estimates for two local SEO engagements.
 * They are the only metrics on the site that are not taken from confirmed
 * case material. Edit the numbers here only.
 *
 * Read by:
 * - the US dental clinic case study
 * - the local pest control case study
 * - the Local Business industry page (via those case studies)
 *
 * Do not paste these numbers into other files. Percentages are calculated.
 */
export const ownerMetrics = {
  dental: {
    timeframeMonths: 8,
    gbpCalls: [47, 104] as const,
    appointmentLeads: [26, 54] as const,
    directionRequests: [29, 63] as const,
    reviews: [73, 139] as const,
    mapPack: { query: "dentist near me", before: 14, after: 2 },
  },
  pest: {
    timeframeMonths: 7,
    gbpCalls: [54, 118] as const,
    quoteRequests: [35, 74] as const,
    directionRequests: [23, 51] as const,
    reviews: [46, 97] as const,
    mapPack: { query: "pest control near me", before: 12, after: 3 },
  },
} as const;

function num(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

function pct(before: number, after: number) {
  const value = Math.round(((after - before) / before) * 100);
  return `${value > 0 ? "+" : ""}${value}%`;
}

function range(label: string, pair: readonly [number, number]): Metric {
  return {
    kind: "range",
    label,
    before: num(pair[0]),
    after: num(pair[1]),
    change: pct(pair[0], pair[1]),
  };
}

export function dentalMetrics(): Metric[] {
  const d = ownerMetrics.dental;
  return [
    range("GBP calls / month", d.gbpCalls),
    range("Appointment leads / month", d.appointmentLeads),
    range("Direction requests / month", d.directionRequests),
    range("Google reviews", d.reviews),
    {
      kind: "range",
      label: `Map pack, “${d.mapPack.query}”`,
      before: `#${d.mapPack.before}`,
      after: `#${d.mapPack.after}`,
      change: "Into the top 3",
    },
  ];
}

export function pestMetrics(): Metric[] {
  const d = ownerMetrics.pest;
  return [
    range("GBP calls / month", d.gbpCalls),
    range("Quote requests / month", d.quoteRequests),
    range("Direction requests / month", d.directionRequests),
    range("Google reviews", d.reviews),
    {
      kind: "range",
      label: `Map pack, “${d.mapPack.query}”`,
      before: `#${d.mapPack.before}`,
      after: `#${d.mapPack.after}`,
      change: "Into the top 3",
    },
  ];
}

export function dentalLede() {
  const d = ownerMetrics.dental;
  return `Over ${d.timeframeMonths} months, GBP calls moved from ${num(d.gbpCalls[0])} to ${num(d.gbpCalls[1])} a month, and the map pack for “${d.mapPack.query}” moved from #${d.mapPack.before} to #${d.mapPack.after}.`;
}

export function pestLede() {
  const d = ownerMetrics.pest;
  return `Over ${d.timeframeMonths} months, GBP calls moved from ${num(d.gbpCalls[0])} to ${num(d.gbpCalls[1])} a month, and the map pack for “${d.mapPack.query}” moved from #${d.mapPack.before} to #${d.mapPack.after}.`;
}

export function dentalMeta() {
  const d = ownerMetrics.dental;
  return `Local SEO for a US dental clinic over ${d.timeframeMonths} months. GBP calls ${num(d.gbpCalls[0])} to ${num(d.gbpCalls[1])} a month. Map pack #${d.mapPack.before} to #${d.mapPack.after}.`;
}

export function pestMeta() {
  const d = ownerMetrics.pest;
  return `Local SEO for a pest control company over ${d.timeframeMonths} months. GBP calls ${num(d.gbpCalls[0])} to ${num(d.gbpCalls[1])} a month. Map pack #${d.mapPack.before} to #${d.mapPack.after}.`;
}
