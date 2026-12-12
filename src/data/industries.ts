export type Industry = {
  slug: string;
  name: string;
  title: string;
  description: string;
  lede: string;
  cases: string[];
  paragraphs: string[];
};

export const industries: Industry[] = [
  {
    slug: "local-business",
    name: "Local business",
    title: "Local businesses that live by the phone",
    description:
      "Local SEO for clinics, trades, and service businesses. Google Business Profile, citations, service pages, and call tracking. Digital Nyst.",
    lede: "If the phone is the cash register, the map listing is the front door. We have done this for a US dental clinic, a pest control company, and a barbershop. The system is the same. The offer is not.",
    cases: ["us-dental-clinic", "local-pest-control", "us-barbershop"],
    paragraphs: [
      "The profile, the citations, and the website have to agree. Categories and services describe the work you want more of. Photos and posts keep the listing from looking abandoned. Reviews are asked for after the job, not scraped from a hope. Name, address, and phone number are identical everywhere they appear.",
      "Behind the listing, each core service gets a page, and the towns you actually serve get pages that explain the visit. Call tracking separates a Google Business Profile call from everything else, so a good month can be told from a loud one.",
      "The dental clinic and the pest control company are written up with the before-and-after figures. The barbershop is the same kind of work, told without a number: profile, citations, map pack, appointments.",
    ],
  },
  {
    slug: "ecommerce",
    name: "Ecommerce",
    title: "Catalogues that rank for the thing they sell",
    description:
      "Ecommerce SEO and Shopify for retailers who need organic search to carry orders. The UK proof: £30k to £450k a month. Digital Nyst.",
    lede: "A catalog does not grow because a blog got longer. It grows when product and collection pages match buying queries, the technical base can hold the inventory, and the internal links point at something a person can purchase.",
    cases: ["uk-shopify-retailer", "uae-automotive-marketplace"],
    paragraphs: [
      "The UK Shopify retailer is the number we will put on the table. Monthly revenue moved from £30,000 to £450,000 in under two years. Organic search was the only channel. The work was product pages, collection pages, technical fixes, faceted navigation, internal linking, and buying-intent content.",
      "The UAE automotive marketplace is the inventory version of the same idea: a large catalog, Dubai as the demand center, technical SEO so the crawl could cope, and content aimed at purchase and lead-generating searches.",
      "Across accounts, click-through on transactional keywords moved from 20% to 34% on average. Titles and pages started saying what the searcher was ready to buy.",
    ],
  },
  {
    slug: "legal",
    name: "Legal",
    title: "Practices with more than one kind of buyer",
    description:
      "SEO for law firms. Practice architecture, YMYL trust signals, local pack, and consultation tracking. A Metro Detroit immigration result. Digital Nyst.",
    lede: "Legal search is two problems at once. The query is specific, and the person checking the answer is cautious. Pages have to be accurate, attributed, and built for the buyer who typed the query, not for the practice list in the footer.",
    cases: ["metro-detroit-immigration-firm"],
    paragraphs: [
      "The public example is a Metro Detroit immigration firm with two audiences, companies and families, on one website. In nine months, organic sessions moved from 3,200 to 5,900, consultation requests from 22 to 41 a month, and business-immigration leads from 9 to 19. The map pack for “immigration lawyer” moved from #7 to #2. Pages cited in Google AI Overviews moved from none to 11.",
      "The structural work is the part other firms can borrow: separate hubs for separate buyers, national pages where the practice is national, attorney pages that hold the credentials, schema that matches the visible bios, and call tracking that splits a lead by practice.",
    ],
  },
  {
    slug: "saas",
    name: "B2B SaaS",
    title: "Product pages a buyer, and a model, can quote",
    description:
      "SEO and AI search for B2B SaaS, including fintech and compliance software. Product clusters, comparison pages, and citations. Digital Nyst.",
    lede: "SaaS search is a map of the product, not a blog about the category. Buyers look for the job, the alternative, and the country they operate in. Answer engines quote the page that states the fact cleanly.",
    cases: [],
    paragraphs: [
      "We have run AI-search programs for 15+ SaaS and ecommerce companies. The work is product keyword clusters, a page per job-to-be-done, comparison and alternatives pages that are fair enough to be trusted, and country or segment pages where the buying motion changes.",
      "Fintech, regtech, and compliance software sit inside this. The pages have to be precise. A model will repeat whatever you were careless about. We use answer blocks, FAQs, and schema, and we track where the product is cited in Google AI Overviews, ChatGPT, and Perplexity.",
      "Demo pages are a conversion problem as much as a ranking problem. The search visit has to land on a page that can take the request, with the tracking to show which cluster produced it. HubSpot is the usual place that attribution lands, when the client is already there.",
    ],
  },
];

export function getIndustry(slug: string) {
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) throw new Error(`Missing industry: ${slug}`);
  return industry;
}
