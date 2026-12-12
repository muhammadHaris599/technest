import type { ResultGroup, Section } from "../lib/types";

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  market: string;
  timeframe: string;
  services: string[];
  description: string;
  lede: string;
  results?: ResultGroup[];
  outcomes?: string[];
  sections: Section[];
};
