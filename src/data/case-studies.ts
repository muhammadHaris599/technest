import type { CaseStudy } from "./case-study-type";
import {
  dentalLede,
  dentalMeta,
  dentalMetrics,
  ownerMetrics,
  pestLede,
  pestMeta,
  pestMetrics,
} from "./owner-metrics";

export type { CaseStudy };

export const caseStudies: CaseStudy[] = [
  {
    slug: "metro-detroit-immigration-firm",
    title: "Two buyers, one website.",
    client: "US immigration law firm",
    market: "Metro Detroit",
    timeframe: "9 months",
    services: ["SEO", "Local SEO", "AI search", "Conversion tracking"],
    description:
      "Multi-practice SEO and lead generation for a Metro Detroit immigration firm. Organic sessions 3,200 to 5,900. Consultation requests 22 to 41 a month.",
    lede: "The firm serves companies and families from a Metro Detroit office, and those buyers do not search the same way. Over nine months the brief was qualified consultation requests, split by practice, not a larger session count.",
    results: [
      {
        title: "Volume, monthly",
        items: [
          { kind: "range", label: "Organic sessions", before: "3,200", after: "5,900", change: "+84%" },
          { kind: "range", label: "Consultation requests", before: "22", after: "41", change: "+86%" },
          { kind: "range", label: "Business immigration leads", before: "9", after: "19", change: "+111%" },
          { kind: "range", label: "Google Business Profile calls", before: "38", after: "71", change: "+87%" },
        ],
      },
      {
        title: "Visibility",
        items: [
          { kind: "range", label: "Keywords in the top 3", before: "14", after: "47", change: "+33 keywords" },
          { kind: "range", label: "Keywords in the top 10", before: "58", after: "142", change: "+84 keywords" },
          { kind: "range", label: "Map pack, “immigration lawyer”, Metro Detroit", before: "#7", after: "#2", change: "Up 5 places" },
          { kind: "range", label: "Pages cited in Google AI Overviews", before: "0", after: "11", change: "11 pages" },
          { kind: "range", label: "Michigan H-1B lawyer", before: "#14", after: "#2", change: "Top 3" },
          { kind: "range", label: "PERM attorney for employers", before: "#31", after: "#6", change: "Up 25 places" },
          { kind: "range", label: "Marriage green card lawyer, Michigan", before: "#11", after: "#3", change: "Top 3" },
        ],
      },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "A general counsel searching for an H-1B sponsorship lawyer is not a spouse searching for a marriage green card lawyer in Michigan. The site had to serve both without watering either down.",
          "Most practice URLs were Michigan-targeted, while the business-immigration work is national. That capped visibility on the higher-value corporate searches. Legal pages are also Your Money or Your Life content: people compare credentials before they call, and the site had grown uneven. Attorney profiles were split across folders. At least one URL carried a stray character. Some practice links pointed at news posts instead of a page that could rank and convert for years.",
          "The numbers that mattered were not cleanly tracked. Two phone numbers, local and toll-free, plus a form, with no reliable way to tie a call to a practice.",
        ],
      },
      {
        heading: "The strategy",
        paragraphs: [
          "More qualified consultation requests, not more traffic for its own sake. We separated Michigan intent from national business-immigration intent, rebuilt the architecture around two hubs, made the trust signals readable to a crawler, and fixed the local profile and the tracking so a lead could be counted by practice.",
        ],
      },
      {
        heading: "Execution",
        paragraphs: ["The work ran across seven tracks."],
        bullets: [
          "Technical: attorney profiles consolidated into one folder with redirects, malformed URLs fixed, sitemaps and canonicals cleaned, redirect chains removed, and Core Web Vitals improved on the WordPress theme.",
          "Architecture: two hubs, business immigration and family immigration, with each visa type as a child page. News stayed on the blog, linked to the evergreen service page.",
          "Content: a keyword-to-page map across the practice areas. National pages for H-1B, L-1, PERM, O-1, EB-5, and E-2, written for general counsel and HR: process, timelines, employer obligations, and cost. Family clusters for marriage green card, fiancé visa, naturalization, and adjustment of status, with FAQs taken from real questions. A seasonal calendar around H-1B cap season, the Visa Bulletin, and policy changes. The existing PERM employer guide promoted as a lead magnet. The Detroit–Windsor location used as the angle for TN visa content aimed at Canadian professionals and the US employers hiring them.",
          "Trust: attorney bylines and a reviewed-by line on legal content, fuller bios, LegalService, Person, FAQ, and breadcrumb schema, plus disclaimers and updated dates on time-sensitive pages.",
          "Local: Google Business Profile set to the primary category Immigration attorney, with secondary categories, services, photos, a posting rhythm, and a review process. Citations and NAP aligned for both phone numbers. Useful Metro Detroit location pages for nearby business hubs, not thin doorway pages.",
          "Authority: association and membership profiles, commentary pitches on policy changes, resource outreach, and a backlink cleanup.",
          "AI search and tracking: short answers, step-by-step sections, and FAQs so pages can be cited. Mentions tracked for questions such as how PERM works for employers and H-1B versus L-1. GA4 events for forms and click-to-call, call tracking on both numbers, leads split by business and family, a clearer consultation ask on every practice page, and a shorter form.",
        ],
      },
      {
        heading: "What changed",
        paragraphs: [
          "Inside nine months, organic sessions moved from 3,200 to 5,900 a month. Consultation requests moved from 22 to 41. Business-immigration leads moved from 9 to 19. Profile calls moved from 38 to 71. The Metro Detroit map pack for “immigration lawyer” moved from #7 to #2. Pages cited in Google AI Overviews moved from none to 11.",
          "The ranking moves that mattered to the two audiences: Michigan H-1B lawyer from #14 to #2, PERM attorney for employers from #31 to #6, and marriage green card lawyer Michigan from #11 to #3.",
        ],
      },
    ],
  },
  {
    slug: "uk-shopify-retailer",
    title: "The catalog was the campaign.",
    client: "UK Shopify retailer",
    market: "United Kingdom",
    timeframe: "Under two years",
    services: ["Ecommerce SEO", "Shopify", "Technical SEO"],
    description:
      "A UK Shopify retailer grew monthly revenue from £30k to £450k in under two years. Organic search was the only channel.",
    lede: "Monthly revenue was £30,000. Organic search was the only growth channel. In under two years, monthly revenue was £450,000. The work was the catalog, not a blog program bolted on the side.",
    results: [
      {
        title: "The commercial result",
        items: [
          { kind: "range", label: "Monthly revenue", before: "£30,000", after: "£450,000", change: "15×" },
          { kind: "single", label: "Growth channel", value: "Organic search only" },
          { kind: "single", label: "Window", value: "Under two years" },
        ],
      },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "The store already had products. What it did not have was a search footprint that matched how people buy: product and collection pages fighting each other, faceted navigation creating thin duplicates, internal links that wandered, and copy written as if traffic were the point.",
        ],
      },
      {
        heading: "The strategy",
        paragraphs: [
          "Treat organic search as the sales channel it actually was. Go after transactional queries. Make the product page and the collection page the things that rank, and make them able to take the order.",
        ],
      },
      {
        heading: "Execution",
        paragraphs: ["The rebuild sat on five pieces of work."],
        bullets: [
          "Product pages rewritten around buying intent, not a generic description.",
          "Collection pages given a real job in the architecture, instead of acting as thin doorways.",
          "Technical fixes so the catalog could be crawled and indexed cleanly.",
          "Faceted navigation brought under control, so filters stopped manufacturing duplicate URLs.",
          "Internal links pointed at the products and collections a searcher could buy.",
        ],
      },
      {
        heading: "What changed",
        paragraphs: [
          "Monthly revenue moved from £30,000 to £450,000. That is fifteen times the starting month. Organic search was the only channel. No second channel is hiding inside the number.",
        ],
      },
    ],
  },
  {
    slug: "uae-automotive-marketplace",
    title: "A large inventory, aimed at a purchase.",
    client: "UAE automotive marketplace",
    market: "Dubai",
    timeframe: "Search program",
    services: ["Technical SEO", "Content", "Ecommerce SEO"],
    description:
      "Technical SEO and Dubai-focused content for a UAE automotive marketplace with a large inventory. Purchase and lead-generating keywords, not general car-interest traffic.",
    lede: "A marketplace with a large inventory, and Dubai as the demand center. The job was to make the technical base hold the catalog, and to aim content at searches that end in a lead or a purchase.",
    outcomes: [
      "Dubai-targeted content, written for the city where the demand actually was.",
      "Technical SEO on a large inventory site, so crawl and indexation could keep up with the catalog.",
      "Query selection biased toward purchase and lead-generating terms rather than general automotive interest.",
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "Inventory sites create their own mess. Filters, location variants, and thin model pages can eat the crawl while the pages that could produce a lead stay buried. A generic “cars in the UAE” page does not help a person in Dubai who is ready to enquire.",
        ],
      },
      {
        heading: "The strategy",
        paragraphs: [
          "Fix the technical base so the inventory can be discovered, then write for Dubai and for the searches that sit next to a purchase or a lead. Interest traffic was not the target.",
        ],
      },
      {
        heading: "Execution",
        paragraphs: [
          "Technical SEO across a large catalog: crawl paths, indexation, and the way inventory pages relate to each other. Content written for Dubai rather than for a generic regional audience. Keyword work pointed at purchase and lead-generating queries.",
        ],
      },
      {
        heading: "What changed",
        paragraphs: [
          "The marketplace came out with a technical base that can hold a large inventory, and with content aimed at Dubai searches that sit next to an enquiry or a purchase.",
        ],
      },
    ],
  },
  {
    slug: "us-barbershop",
    title: "The map listing is the front door.",
    client: "US barbershop",
    market: "United States",
    timeframe: "Local search program",
    services: ["Local SEO", "Google Business Profile"],
    description:
      "Local SEO for a US barbershop: Google Business Profile, citations, map pack visibility, and appointment-driven traffic.",
    lede: "A barbershop earns when the chair is booked. The front door is the map listing, not a brochure homepage. The work was the profile, the citations, and a path that ends in an appointment.",
    outcomes: [
      "A Google Business Profile treated as the primary local page, not an afterthought.",
      "Citations and NAP brought into line with the site.",
      "Map pack visibility improved for the searches that produce a booking.",
      "More of the local traffic arriving with an appointment in mind.",
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "A local service business with an empty hour does not have a branding problem. It has a discovery problem. If the profile is thin and the citations disagree with the site, the map pack sends the booking somewhere else.",
        ],
      },
      {
        heading: "The strategy",
        paragraphs: [
          "Make the Google Business Profile the page people actually use, clean the citation footprint, and point every local visit at an appointment rather than at a story about the shop.",
        ],
      },
      {
        heading: "Execution",
        paragraphs: [
          "Google Business Profile work, citation cleanup, and the on-site path from a local search to a booking. The measure was appointment-driven traffic and map pack visibility, not a blog.",
        ],
      },
      {
        heading: "What changed",
        paragraphs: [
          "Map pack visibility strengthened, and a larger share of the visits arrived ready to book a chair.",
        ],
      },
    ],
  },
  {
    slug: "commercial-site-authority",
    title: "Pages that earned their own links.",
    client: "Commercial website",
    market: "Organic search",
    timeframe: "Content and authority",
    services: ["Content", "On-page SEO", "Authority"],
    description:
      "Organic traffic up 43%, bounce rate down 22%, 17 backlinks earned without outreach, and top-five rankings for more than 20 high-volume keywords.",
    lede: "One engagement where the pages themselves did the authority work. Organic traffic rose 43%. Bounce rate fell 22%. Seventeen backlinks arrived without an outreach pitch. More than 20 high-volume keywords reached the top five.",
    results: [
      {
        title: "What the engagement produced",
        items: [
          { kind: "single", label: "Organic traffic", value: "+43%" },
          { kind: "single", label: "Bounce rate", value: "−22%" },
          { kind: "single", label: "Backlinks earned without outreach", value: "17" },
          { kind: "single", label: "High-volume keywords in the top 5", value: "20+" },
        ],
      },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "The site needed rankings on competitive, high-volume terms, and it needed visits that stayed. A link-building campaign was not the lever. The pages had to be worth citing.",
        ],
      },
      {
        heading: "The strategy",
        paragraphs: [
          "Put the effort into pages that match the query and hold the reader. Let the links arrive because the page is the better reference, not because someone asked.",
        ],
      },
      {
        heading: "Execution",
        paragraphs: [
          "On-page work and content built for the terms that carried volume. The seventeen backlinks were unsolicited. They are counted because they showed up, not because a pitch went out.",
        ],
      },
      {
        heading: "What changed",
        paragraphs: [
          "Organic traffic up 43%. Bounce rate down 22%. Seventeen backlinks earned without outreach. Top-five rankings for more than 20 high-volume keywords.",
        ],
      },
    ],
  },
  {
    slug: "us-dental-clinic",
    title: "Patients from the map, not from a brochure.",
    client: "US dental clinic",
    market: "United States",
    timeframe: `${ownerMetrics.dental.timeframeMonths} months`,
    services: ["Local SEO", "Google Business Profile", "Call tracking"],
    description: dentalMeta(),
    lede: dentalLede(),
    results: [{ title: "Local acquisition", items: dentalMetrics() }],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "The clinic was being found, sometimes, for the wrong treatment. The Google Business Profile was incomplete. Categories did not match the work the clinic wanted more of. Calls from the listing were not tracked, so a busy week and a useful week looked the same.",
          "The website was a homepage with a phone number. The services people actually search, and the towns they search from, did not have pages. Reviews had started and then stalled.",
        ],
      },
      {
        heading: "The strategy",
        paragraphs: [
          "Make the listing the front door, and make the website agree with it. Every high-intent treatment gets a page that matches what the map result promises. Calls are tracked so the clinic can see which searches become a patient.",
        ],
      },
      {
        heading: "Execution",
        paragraphs: ["The local system, built as one piece."],
        bullets: [
          "Primary and secondary Google Business Profile categories aligned to the treatments the clinic wants more of, not to every service it has ever offered.",
          "Services filled in on the profile, with descriptions that match the pages on the site.",
          "Photos of the clinic, the team at work, and the treatments, uploaded as a set rather than a single storefront shot. A posting rhythm so the profile does not go quiet.",
          "A review process that asks after a completed visit, from the people who were actually in the chair, not a generic blast to an old list.",
          "Citation cleanup and one NAP across the profile, the site, and the directories. The name, the address, and the phone number stopped disagreeing.",
          "Local landing pages for the core treatments and for the real service area, written as useful pages about how a visit works.",
          "Service-area content for the towns the clinic actually serves. No doorway pages built only to mention a city name.",
          "Call tracking on the profile number and on the site, so a call can be tied to the listing instead of dumped into a single phone total.",
        ],
      },
      {
        heading: "What changed",
        paragraphs: [
          "The listing started producing patient calls, appointment leads, and direction requests at a higher rate, and the map position for the primary local query moved into the top three. Reviews accumulated because the ask happened after the visit. The figures for this engagement are in the table above.",
        ],
      },
    ],
  },
  {
    slug: "local-pest-control",
    title: "The call comes from the listing.",
    client: "Local pest control company",
    market: "United States",
    timeframe: `${ownerMetrics.pest.timeframeMonths} months`,
    services: ["Local SEO", "Google Business Profile", "Call tracking"],
    description: pestMeta(),
    lede: pestLede(),
    results: [{ title: "Local acquisition", items: pestMetrics() }],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "Pest control is a call business. Someone has a problem in the house and they call the company the map shows them. This company’s profile was easy to skip: thin services, inconsistent name and phone number across directories, and no way to know which calls came from the listing.",
          "The site did not cover the services they sell or the towns they drive to. Emergency searches and planned-treatment searches were landing in the same vague page, if they landed at all.",
        ],
      },
      {
        heading: "The strategy",
        paragraphs: [
          "Win the map pack for the searches that produce a call, then make the page behind the listing specific enough to turn the call into a quote. Track the calls so the profile is judged on jobs, not on views.",
        ],
      },
      {
        heading: "Execution",
        paragraphs: ["Same local system, fitted to a call-driven trade."],
        bullets: [
          "Google Business Profile categories set around pest control, with secondary categories only where the company actually does the work.",
          "Services listed to match the real offer, including the difference between an emergency call-out and a scheduled treatment.",
          "Photos of trucks, technicians, and completed work, plus a posting rhythm tied to seasonal problems rather than generic tips.",
          "Review generation after a completed job, when the customer has seen the result.",
          "Citation and NAP cleanup so directories, the profile, and the site show one name, one address, and one number.",
          "Local landing pages for the core services, each with a straight explanation of what happens on the visit and a click-to-call.",
          "Service-area pages for the towns in the real coverage area, written as service pages, not as city-name swaps.",
          "Call tracking on the profile and on the site, separated so a GBP call is not mixed into every other source.",
        ],
      },
      {
        heading: "What changed",
        paragraphs: [
          "More calls and quote requests came through the profile, direction requests rose with them, and the map pack position for the primary local query moved into the top three. The review count grew off the back of the post-job ask. The figures for this engagement are in the table above.",
        ],
      },
    ],
  },
];

export function getCase(slug: string) {
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) throw new Error(`Missing case study: ${slug}`);
  return study;
}

export function relatedCases(slug: string, count = 2) {
  const index = caseStudies.findIndex((item) => item.slug === slug);
  const related = [];
  for (let step = 1; related.length < count && step < caseStudies.length; step += 1) {
    related.push(caseStudies[(index + step) % caseStudies.length]);
  }
  return related;
}
