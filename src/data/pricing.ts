export const plans = [
  {
    id: "starter",
    name: "Starter",
    price: 999,
    fit: "Local businesses and early-stage brands building a steady lead pipeline.",
    points: [
      "One core channel, SEO or ads",
      "Bi-weekly reporting and a call",
      "Basic landing-page conversion work",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: 1799,
    fit: "Growth-stage brands scaling across more than one channel.",
    points: [
      "SEO, ads, and conversion work together",
      "Weekly optimization sprints and testing",
      "Priority Slack or WhatsApp support",
    ],
    emphasis: true,
  },
  {
    id: "scale",
    name: "Scale",
    price: 2799,
    fit: "Established brands that need several channels run as one engine.",
    points: [
      "Four or more channels in one system",
      "Advanced attribution and a live dashboard",
      "A dedicated growth manager",
    ],
  },
] as const;

export function usd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
