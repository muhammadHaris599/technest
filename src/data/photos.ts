export type Photo = {
  alt: string;
  width: number;
  height: number;
};

export const photos: Record<string, Photo> = {
  window: {
    alt: "A laptop open on a long table beside a tall window",
    width: 1200,
    height: 1500,
  },
  corridor: {
    alt: "A long office corridor with glass meeting rooms and a kitchen",
    width: 1440,
    height: 960,
  },
  papers: {
    alt: "Hands marking a printed page with a pen",
    width: 1440,
    height: 960,
  },
  laptop: {
    alt: "Hands typing on a laptop at a wooden desk",
    width: 1440,
    height: 960,
  },
  notes: {
    alt: "A pen over a page of sketches, with a notebook and a cup on the desk",
    width: 1440,
    height: 960,
  },
  briefing: {
    alt: "Two people at a table, a notebook and a laptop between them",
    width: 1440,
    height: 960,
  },
  shop: {
    alt: "Clothing racks in a shop, with a mirror and pendant lights",
    width: 1440,
    height: 960,
  },
  chairs: {
    alt: "Three barber chairs in a brick shop",
    width: 1440,
    height: 960,
  },
  clinic: {
    alt: "A dental treatment room with a chair, sink, and cabinets",
    width: 1440,
    height: 900,
  },
  stacks: {
    alt: "Wooden library shelves filled with bound volumes",
    width: 1440,
    height: 960,
  },
  downtown: {
    alt: "A wide downtown street with traffic and tall buildings",
    width: 1440,
    height: 900,
  },
  porch: {
    alt: "A shingled house with a white porch and a lawn",
    width: 1440,
    height: 960,
  },
  table: {
    alt: "A working session around a table, with laptops and notes on the wall",
    width: 1440,
    height: 960,
  },
  room: {
    alt: "A spare desk, a chair, and a framed print against a white wall",
    width: 1440,
    height: 900,
  },
};

export const servicePhoto: Record<string, string> = {
  seo: "laptop",
  "ai-search": "notes",
  "performance-marketing": "downtown",
  cro: "papers",
  "web-development": "room",
  "shopify-development": "shop",
  "lead-generation": "briefing",
  email: "notes",
  "social-media": "briefing",
  "white-label-seo": "table",
};

export const casePhoto: Record<string, string> = {
  "metro-detroit-immigration-firm": "stacks",
  "uk-shopify-retailer": "shop",
  "uae-automotive-marketplace": "downtown",
  "us-barbershop": "chairs",
  "commercial-site-authority": "laptop",
  "us-dental-clinic": "clinic",
  "local-pest-control": "porch",
};

export const postPhoto: Record<string, string> = {
  "what-a-revenue-leak-audit-finds": "papers",
  "getting-cited-when-the-answer-is-written-for-you": "notes",
  "the-product-page-is-the-salesperson": "shop",
};
