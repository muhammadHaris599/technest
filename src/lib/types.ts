export type Metric =
  | { kind: "range"; label: string; before: string; after: string; change: string }
  | { kind: "single"; label: string; value: string };

export type Section = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ResultGroup = {
  title: string;
  items: Metric[];
};

export type Faq = { q: string; a: string };
