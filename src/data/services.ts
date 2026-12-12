import type { Faq, Section } from "../lib/types";

export type Service = {
  slug: string;
  name: string;
  nav: string;
  title: string;
  description: string;
  lede: string;
  problem: string;
  includes: string[];
  steps: { title: string; text: string }[];
  links: { href: string; label: string }[];
  faqs: Faq[];
  sections: Section[];
};

export const services: Service[] = [
  {
    slug: "seo",
    name: "SEO",
    nav: "SEO",
    title: "Search that turns into booked work",
    description:
      "Technical SEO, buying-intent pages, and authority for companies that need consultations and sales, not a larger session chart. Digital Nyst.",
    lede: "Rankings are a means. The work is the consultation, the sale, or the call that follows. We build the structure, the pages, and the authority so the queries that carry revenue are the ones that move.",
    problem:
      "Most SEO retainers report sessions. Sessions from the wrong query, landing on a page that cannot close, are a cost. We start from the queries a buyer uses when they are ready, and we make those the pages that rank.",
    includes: [
      "Technical fixes, indexation, and internal links",
      "A keyword-to-page map biased to buying intent",
      "On-page work for the terms that can pay",
      "Content direction, not a pile of posts",
      "Local SEO when the business is local",
      "A monthly readout on leads, calls, and rankings together",
    ],
    steps: [
      { title: "Audit", text: "Crawl, index, Search Console, and the pages that already get impressions they do not deserve." },
      { title: "Map", text: "One primary page per money query. Michigan intent stays separate from national intent. Product intent stays off the blog." },
      { title: "Publish", text: "Templates, titles, internal links, and the content the map calls for. Titles are written for the click, not for a keyword count." },
      { title: "Compound", text: "Weekly movement on the terms that can turn into a lead. Dead pages get merged or redirected." },
    ],
    links: [
      { href: "/case-studies/metro-detroit-immigration-firm", label: "Immigration firm, Metro Detroit — consultations 22 to 41 a month" },
      { href: "/case-studies/uk-shopify-retailer", label: "UK Shopify retailer — £30k to £450k a month, organic only" },
      { href: "/case-studies/commercial-site-authority", label: "Commercial site — traffic +43%, 17 unsolicited links" },
    ],
    faqs: [
      {
        q: "How long before search moves?",
        a: "The Metro Detroit immigration engagement moved consultation requests from 22 to 41 a month inside nine months. The UK retailer took under two years to go from £30k to £450k a month. Competitive terms do not turn in a fortnight, and we will not say they do.",
      },
      {
        q: "Do you guarantee the first page?",
        a: "No. We publish the work and the rankings beside the leads. A promise of page one is a tell, not a plan.",
      },
      {
        q: "Is the writing included?",
        a: "Direction, briefs, and the pages the map requires are part of the engagement, scaled to the tier. Starter is one channel. Growth and Scale carry more of the publishing.",
      },
    ],
    sections: [
      {
        heading: "The technical base",
        paragraphs: [
          "If the site cannot be crawled, the rest is theater. We work through indexation, canonicals, redirect chains, internal links, structured data, and speed. On a WordPress service site that meant consolidating stray URLs and cleaning the theme. On a Shopify catalog it meant faceted navigation that had been manufacturing duplicates.",
        ],
      },
      {
        heading: "Pages for the query that can pay",
        paragraphs: [
          "A blog post is the wrong home for a transactional term. Service pages, location pages, product pages, and collection pages get the query, the proof, and the ask. Across client accounts, click-through on transactional keywords moved from 20% to 34% on average, mostly because the title finally matched the thing the searcher meant to buy.",
        ],
      },
      {
        heading: "Authority without the theater",
        paragraphs: [
          "Links still matter. We would rather earn them from pages worth citing than rent them. One engagement picked up 17 backlinks without outreach, alongside a 43% lift in organic traffic and a 22% drop in bounce rate. Where a digital PR pitch is the right tool, we use it. Where it is not, we do not pretend a spreadsheet of outreach is a strategy.",
        ],
      },
    ],
  },
  {
    slug: "ai-search",
    name: "AI search",
    nav: "AI search",
    title: "Be the source the answer cites",
    description:
      "Answer engine optimization and generative engine optimization. Pages structured so Google AI Overviews, ChatGPT, and Perplexity can cite them. Digital Nyst.",
    lede: "Answer engine optimization is the work of being cited when a system writes the short answer. Generative engine optimization is the same discipline aimed at AI Overviews and other generated results. The page has to be extractable, attributable, and actually right.",
    problem:
      "A beautiful essay that never states the answer will not be quoted. A thin FAQ written for a schema checkbox will be ignored, or worse, quoted and then distrusted. The companies that show up have a direct answer, a clear entity, and a page a model can point at.",
    includes: [
      "Question mapping for the queries that precede a lead",
      "Answer blocks, steps, and FAQs a citation can lift",
      "Schema that matches the visible page",
      "Entity cleanup so the brand, the product, and the people are unambiguous",
      "Citation tracking across AI Overviews and answer engines",
      "A program we have run for 15+ SaaS and ecommerce companies",
    ],
    steps: [
      { title: "Questions", text: "The prompts and queries a buyer actually uses, including the comparison and the “how does this work” question." },
      { title: "Answers", text: "A short answer near the top, then the steps, the table, the caveat. Written by people who know the subject." },
      { title: "Entities", text: "Schema, authorship, and internal links that tell a crawler what the page is and who stands behind it." },
      { title: "Citations", text: "We track which pages get cited and which questions still quote a competitor. Then we close the gap." },
    ],
    links: [
      { href: "/case-studies/metro-detroit-immigration-firm", label: "Immigration firm — pages cited in AI Overviews, 0 to 11" },
      { href: "/industries/saas", label: "How this applies to B2B SaaS" },
    ],
    faqs: [
      {
        q: "What is the difference between AEO and GEO?",
        a: "AEO is optimization for answer engines: the box, the overview, the chat answer. GEO is the generative side of that, including Google AI Overviews and the answers written by ChatGPT, Perplexity, and similar systems. In practice we run them as one program. The page is the asset.",
      },
      {
        q: "Does this replace SEO?",
        a: "No. Cited pages are usually pages that already deserve to rank. AI search sits on top of a clean technical base and a page that matches the question. We do not sell it as a shortcut around that.",
      },
      {
        q: "Have you done this before?",
        a: "Yes. AI-search programs for 15+ SaaS and ecommerce companies, and a legal engagement that moved cited pages in Google AI Overviews from none to 11 in nine months.",
      },
    ],
    sections: [
      {
        heading: "What gets cited",
        paragraphs: [
          "Short answer summaries. Step-by-step sections. Comparison tables. FAQs that match real questions, such as how a process works for an employer, not a paraphrase of the homepage. Schema for FAQ, Article, Product, or Service, matching what a person can see. Dates on anything time-sensitive.",
        ],
      },
      {
        heading: "What we track",
        paragraphs: [
          "Whether the brand is mentioned, whether a specific URL is cited, and which questions still belong to someone else. The immigration engagement is the public example with a number: zero pages cited in Google AI Overviews at the start, 11 at nine months. The SaaS and ecommerce programs are the broader body of work, fifteen and counting.",
        ],
      },
    ],
  },
  {
    slug: "performance-marketing",
    name: "Performance marketing",
    nav: "Paid media",
    title: "Paid media judged by the pipeline",
    description:
      "Google, Meta, and TikTok ads run against leads and sales. Tracking first, buyer intent second, creative that matches the page. Digital Nyst.",
    lede: "Google, Meta, and TikTok, run as one system with the page they land on. We judge a campaign by the lead or the sale it can account for. Clicks are a cost. They are not the result.",
    problem:
      "Accounts drift toward the cheapest click and the broadest audience. The dashboard looks busy. The pipeline does not. The landing page was written for a different offer than the ad. Nobody can say which term produced a customer.",
    includes: [
      "Google, Meta, and TikTok, alone or together",
      "Conversion tracking before budget is scaled",
      "Query, placement, and audience review every week",
      "Creative tied to the offer on the page",
      "Spend paid to the platform, not bundled into our fee",
      "A readout in leads and revenue, not in impressions",
    ],
    steps: [
      { title: "Tracking", text: "Events for the lead, the call, and the sale. If we cannot see it, we do not scale it." },
      { title: "Intent", text: "Search terms and audiences that can buy. Research queries get a different budget, or none." },
      { title: "Match", text: "The ad, the page, and the offer say the same thing. Message mismatch is a tax." },
      { title: "Prune", text: "Weekly cuts. Terms, placements, and creative that do not produce a lead come out." },
    ],
    links: [
      { href: "/services/cro", label: "The page after the click" },
      { href: "/pricing", label: "Retainers, with media spend kept separate" },
    ],
    faqs: [
      {
        q: "Is ad spend included in the retainer?",
        a: "No. You pay Google, Meta, or TikTok directly. The retainer is strategy, build, creative direction, and the weekly optimization. The quote still depends on how much you spend and how competitive the auctions are.",
      },
      {
        q: "Which platforms?",
        a: "Google, Meta, and TikTok. We start where the buyer already is. A local service often starts on Google and the map. A store often needs Meta or TikTok beside search. We do not open all three because a proposal looks fuller.",
      },
      {
        q: "What do you report?",
        a: "Leads, calls, and purchases we can attribute, with the cost beside them. We do not lead the meeting with click-through rate.",
      },
    ],
    sections: [
      {
        heading: "Search ads",
        paragraphs: [
          "Exact and phrase terms around the offer. Negatives for the research queries that look related and never buy. Landing pages that repeat the promise in the ad. The same discipline that lifted transactional organic click-through from 20% to 34% applies here: the words have to match the intent.",
        ],
      },
      {
        heading: "Meta and TikTok",
        paragraphs: [
          "Creative is the targeting. We test offers and angles against a page that can convert, and we stop the ones that buy attention without a lead. Paid social is coordinated with the organic profile so the account a person checks does not contradict the ad.",
        ],
      },
    ],
  },
  {
    slug: "cro",
    name: "Conversion",
    nav: "CRO",
    title: "The same traffic, more of it paying",
    description:
      "Conversion work on the page after the click: offer, proof, form length, speed, and message match. Measured in leads and sales. Digital Nyst.",
    lede: "Conversion work is not a new color on the button. It is the offer, the proof, the length of the form, the speed of the page, and whether the page says what the ad or the query promised.",
    problem:
      "Traffic arrives and leaves. The form asks for a life story before a consultation. The call to action sits below a stock paragraph. Analytics cannot tell a lead from a bounce, so every opinion about the page is a guess.",
    includes: [
      "A read of analytics before a redesign",
      "Message match from query or ad to page",
      "Form and CTA changes tied to the actual sale",
      "Speed, where it is costing the conversion",
      "Events in GA4 and Tag Manager",
      "A test where the volume can support one",
    ],
    steps: [
      { title: "Read", text: "Where people enter, where they leave, which pages already produce the lead." },
      { title: "Name the friction", text: "A long form, a vague offer, a slow template, a headline that hedges." },
      { title: "Change one thing that matters", text: "Then the next. We do not relaunch the whole page because a workshop ran long." },
      { title: "Count", text: "The lead, the call, the checkout. If the number did not move, the change did not count." },
    ],
    links: [
      { href: "/case-studies/metro-detroit-immigration-firm", label: "Immigration firm — shorter form, ask on every practice page" },
      { href: "/services/performance-marketing", label: "Paid traffic needs a page that can close" },
    ],
    faqs: [
      {
        q: "Do you run A/B tests on every change?",
        a: "When the page has the volume to read a test, yes. Many service businesses do not. In that case we change the obvious friction, ship it, and watch the lead count. We do not invent a significance story from a handful of sessions.",
      },
      {
        q: "Will you quote a conversion lift up front?",
        a: "No. We can show what changed on past work, such as a consultation form that was shortened and an ask placed on every practice page. We will not print a percentage we do not have.",
      },
      {
        q: "Is this a separate retainer?",
        a: "Basic landing-page conversion work is inside Starter. A proper testing cadence sits in Growth and Scale, beside the channel work.",
      },
    ],
    sections: [
      {
        heading: "What we actually change",
        paragraphs: [
          "Headlines that state the offer. Proof that is specific. Forms that ask for the minimum required to start a sale. A consultation or checkout path that is visible without a hunt. On the immigration engagement, practice pages carried a clear consultation ask, the form got shorter, and calls were tracked separately for business and family work so the firm could see which pages earned the meeting.",
        ],
      },
    ],
  },
  {
    slug: "web-development",
    name: "Web development",
    nav: "Web",
    title: "A site that can carry the revenue",
    description:
      "Shopify, WordPress, and custom builds for companies that need the site to take a lead or an order. Fast, editable, measured. Digital Nyst.",
    lede: "The platform follows the business. Shopify when the catalog is the business. WordPress when the service firm lives on content and practice pages. Custom when either of those would fight the product. All three get the same standard: fast, legible, and instrumented.",
    problem:
      "Sites get rebuilt because they look dated, and they launch just as unable to rank or convert. The template is heavy. The editor cannot change a headline without a ticket. The form does not fire an event. The new site is a brochure with a larger font.",
    includes: [
      "Shopify, with a dedicated practice for storefronts",
      "WordPress for content-led service firms",
      "Custom builds when a platform would get in the way",
      "Semantic HTML and a performance budget",
      "Analytics events planned with the templates",
      "An editor the client can actually use",
    ],
    steps: [
      { title: "Job of the site", text: "Order, consultation, or application. The template is designed around that job." },
      { title: "System", text: "Type, grid, components. Pages are assembled, not invented one at a time." },
      { title: "Build", text: "Templates, CMS fields, speed, and the events that prove a lead." },
      { title: "Hand over", text: "You can edit the pages that change. We keep the ones that should not break." },
    ],
    links: [
      { href: "/services/shopify-development", label: "Shopify storefronts" },
      { href: "/case-studies/uk-shopify-retailer", label: "UK retailer — the catalog carried the revenue" },
      { href: "/case-studies/metro-detroit-immigration-firm", label: "WordPress service site — architecture rebuilt" },
    ],
    faqs: [
      {
        q: "Which platform should we use?",
        a: "Shopify for a catalog that has to sell. WordPress for a firm whose pages are the product: practices, locations, articles. Custom when the business is the software, or when a theme would cost more to fight than to replace. We will say which, and why, before anyone designs a homepage.",
      },
      {
        q: "Do you only design, or do you build?",
        a: "We build. Design that cannot be shipped, edited, and measured is a picture. The Shopify page shows storefront design. The commercial proof is the retailer whose monthly revenue moved from £30k to £450k.",
      },
      {
        q: "Will the site be something we can edit?",
        a: "Yes. Product copy, articles, and practice pages should not require a developer. Structural templates stay protected so a Friday edit does not break tracking.",
      },
    ],
    sections: [
      {
        heading: "Shopify",
        paragraphs: [
          "Product templates, collection logic, a theme that stays fast, and apps kept to the ones that earn their weight. The storefront work lives on its own page, including a set of homepages across six catalogs. The revenue proof is separate and real: a UK retailer, organic search only, £30k to £450k a month.",
        ],
      },
      {
        heading: "WordPress",
        paragraphs: [
          "Service firms accumulate pages the way catalogs accumulate products. The immigration engagement was a WordPress site: attorney URLs consolidated, practice hubs rebuilt, images and scripts brought under control, schema added. The CMS stayed. The architecture stopped fighting the rankings.",
        ],
      },
      {
        heading: "Custom",
        paragraphs: [
          "When the business is not a catalog and not a set of service pages, we design and build the specific path: a demo request, an application, a pricing page that can be changed without a release panic. The standard is the same. Semantic, fast, and measured.",
        ],
      },
    ],
  },
  {
    slug: "shopify-development",
    name: "Shopify",
    nav: "Shopify",
    title: "Shopify, built to sell and then kept that way",
    description:
      "Shopify storefronts, product and collection templates, and the search work that made a UK retailer £450k a month from £30k. Digital Nyst.",
    lede: "A Shopify store is a sales floor with a URL. We design the homepage, the product, and the collection so a person can understand the offer and buy it. Then we keep the theme fast and the catalog findable.",
    problem:
      "Themes ship with a hero, a logo row, and a product grid that could belong to any store. Apps accumulate. Collection pages are thin. Facets create duplicate URLs. The store looks finished and still depends on paid traffic for every order.",
    includes: [
      "Homepage, product, and collection templates",
      "A theme kept fast on purpose",
      "Apps only where they earn a place",
      "Faceted navigation that does not spawn duplicates",
      "Product and collection SEO tied to buying queries",
      "Checkout-adjacent tracking the merchant can read",
    ],
    steps: [
      { title: "Catalogue", text: "What you sell, how it is grouped, and which pages should rank." },
      { title: "Templates", text: "Homepage, product, collection. One system, not a new layout every Friday." },
      { title: "Theme", text: "Type, image, speed. The apps list gets shorter before it gets longer." },
      { title: "Findability", text: "Titles, internal links, and facets, so organic can carry orders." },
    ],
    links: [
      { href: "/case-studies/uk-shopify-retailer", label: "UK Shopify retailer — £30,000 to £450,000 a month" },
      { href: "/industries/ecommerce", label: "Ecommerce, beyond the theme" },
    ],
    faqs: [
      {
        q: "Are the storefronts on this page live client stores?",
        a: "They are storefronts we designed, shown here under their own names. The commercial result we will put a number on is the UK retailer: monthly revenue from £30,000 to £450,000, organic search as the only channel, in under two years.",
      },
      {
        q: "Do you work inside an existing theme?",
        a: "Yes, when the theme is sound. We would rather repair a fast theme than reskin a slow one. If the theme is the problem, we say so.",
      },
      {
        q: "Can you take the SEO as well as the build?",
        a: "That is the usual engagement. The retailer result came from product and collection pages, technical fixes, faceted navigation, internal links, and buying-intent content. The theme alone did not do it.",
      },
    ],
    sections: [
      {
        heading: "What the build includes",
        paragraphs: [
          "A homepage that states the offer in the first screen. Product templates with the facts a buyer needs and a path to the cart that is not a puzzle. Collection pages with a point of view, so they can rank and still be useful. Navigation a person can learn in one pass.",
          "We keep the app list short. Every app is a script. Speed is part of the conversion rate, and part of whether the collection page gets indexed at all.",
        ],
      },
      {
        heading: "Search, on the same store",
        paragraphs: [
          "The UK engagement is the proof we will stand next to the design. Monthly revenue moved from £30,000 to £450,000 in under two years. Organic search was the only channel. The work was product pages, collection pages, technical fixes, faceted navigation, internal linking, and copy written for people who were ready to buy.",
        ],
      },
    ],
  },
  {
    slug: "lead-generation",
    name: "Lead generation",
    nav: "Leads",
    title: "From the right stranger to a booked conversation",
    description:
      "Lead generation as a path: offer, page, tracking, and follow-up. Built for firms that sell a consultation, not a click. Digital Nyst.",
    lede: "A lead is a person who asked to be contacted, about a specific offer, and whom you can reach. We build the path from the query or the ad to that request, and the tracking that tells you which path produced it.",
    problem:
      "Forms collect names nobody calls. The offer is “contact us”. The page is the homepage. Sales and marketing argue about quality because nobody tagged the source. Volume goes up. The calendar does not.",
    includes: [
      "An offer a buyer can understand",
      "A page for that offer, not the homepage by default",
      "Forms short enough to finish",
      "Call tracking where the phone is the conversion",
      "Source, campaign, and page on every lead",
      "A handoff your sales process can actually use",
    ],
    steps: [
      { title: "Offer", text: "What the conversation is for. A consultation, a quote, a demo. Named, not implied." },
      { title: "Page", text: "One page that makes the case and asks. Proof on the page, not in a PDF nobody opens." },
      { title: "Capture", text: "Form, call, or both. Tracked. Split by service line when the business has more than one." },
      { title: "Follow-up", text: "The speed and the sequence after the request. A lead that waits a week is a lead you paid for twice." },
    ],
    links: [
      { href: "/case-studies/metro-detroit-immigration-firm", label: "Consultations 22 to 41 a month, split by practice" },
      { href: "/services/email", label: "What happens after they raise a hand" },
    ],
    faqs: [
      {
        q: "Do you sell shared leads?",
        a: "No. We build the system on your site and your accounts. The lead is yours. We do not run a shared-lead marketplace.",
      },
      {
        q: "What does a good month look like?",
        a: "On the immigration engagement, consultation requests moved from 22 to 41 a month, and business-immigration leads from 9 to 19. That is the shape we aim at: more of the right conversations, counted separately from raw traffic.",
      },
      {
        q: "Can this include ads and search together?",
        a: "Yes. Growth and Scale are built for that. Starter is one channel. The tracking is the same either way, or the channels cannot be compared.",
      },
    ],
    sections: [
      {
        heading: "Quality before volume",
        paragraphs: [
          "On the immigration engagement the goal was written down first: qualified consultation requests, split between business and family. Organic sessions did rise, from 3,200 to 5,900, but the number in the meeting was the consultations. Tracking was built so a form fill and a call could be attributed, and so the two practices were not poured into one bucket.",
        ],
      },
    ],
  },
  {
    slug: "email",
    name: "Email and lifecycle",
    nav: "Email",
    title: "Revenue from people who already raised a hand",
    description:
      "Lifecycle email for stores and service firms. Welcome, post-purchase, and the note that gets a second order or a booked call. Digital Nyst.",
    lede: "Email is the channel you do not have to rebuy every morning. We build the sequences that follow a real action: a first order, a consultation request, a browse that stalled. The measure is revenue or booked conversations, not the open rate.",
    problem:
      "The list exists. The calendar is a monthly newsletter nobody asked for. Browse and post-purchase are left to a default flow from the platform. Service firms capture an email and then wait for the person to remember them.",
    includes: [
      "Welcome and the first useful message",
      "Post-purchase and replenishment for stores",
      "Browse and checkout recovery where the platform supports it",
      "A nurture path toward a consultation for service firms",
      "Win-back for people who went quiet",
      "Reporting on revenue or booked calls, not vanity opens",
    ],
    steps: [
      { title: "Map the actions", text: "Purchase, request, browse, silence. Each one gets a job, or it gets nothing." },
      { title: "Write the few that matter", text: "Short sequences. A reason to open that is not a discount every time." },
      { title: "Wire the data", text: "The platform has to know what they bought or asked for. Otherwise the email is a poster." },
      { title: "Count revenue", text: "Orders and bookings attributed to the flow. Opens are a diagnostic, not the score." },
    ],
    links: [
      { href: "/services/shopify-development", label: "Shopify, where the flows have to meet the catalog" },
      { href: "/industries/ecommerce", label: "Ecommerce lifecycle" },
    ],
    faqs: [
      {
        q: "Which platforms?",
        a: "The one you already pay for, if it can send a triggered flow: Shopify’s own tools, Klaviyo, HubSpot, or a comparable system. We will not make you migrate for the sake of a diagram.",
      },
      {
        q: "Do you promise a revenue percentage from email?",
        a: "No. The UK retailer’s £30k to £450k was organic search, and we will not reassign it to email. Email is how a first order becomes a second one, and how a service enquiry becomes a booked call. We report that directly.",
      },
      {
        q: "Is this only for stores?",
        a: "No. A firm that sells a consultation needs a short sequence after the request and a slower one for people who are not ready. The content is different. The discipline is the same.",
      },
    ],
    sections: [
      {
        heading: "Stores",
        paragraphs: [
          "Welcome, post-purchase, and the replenishment or cross-sell that fits the product. Browse and checkout recovery if the data is clean enough to send something specific. We would rather send three precise messages than a weekly blast with a new subject line and the same grid.",
        ],
      },
      {
        heading: "Firms",
        paragraphs: [
          "After a consultation request, the next message should help the meeting happen: what to prepare, who they will speak with, how long it takes. For people who are early, a short sequence that answers the question they already searched, and then asks again.",
        ],
      },
    ],
  },
  {
    slug: "social-media",
    name: "Social",
    nav: "Social",
    title: "Social that feeds the pipeline",
    description:
      "Social profiles and content pointed at a page that can convert, coordinated with paid social when ads are in the plan. Digital Nyst.",
    lede: "The profile is a trust check. People leave the ad, or the search result, and look at what you posted. We make that check pass, and we point the bio at a page that can take the lead or the order.",
    problem:
      "Feeds get filled because a calendar said so. The bio links to the homepage. Paid social runs in another tab, with a different offer. Nobody can say whether any of it produced a customer. The report is a reach number.",
    includes: [
      "Profile, bio, and the link people actually tap",
      "A content rhythm tied to the offer, not to a meme calendar",
      "Creative that can also run as an ad",
      "Coordination with Meta and TikTok when those are in the plan",
      "A path from the profile to a page that converts",
      "Reporting that includes leads, not only reach",
    ],
    steps: [
      { title: "Profile", text: "Name, category, bio, and a link to a specific page. The trust check takes ten seconds." },
      { title: "Subjects", text: "A short list of things you can talk about that connect to what you sell." },
      { title: "Make", text: "Posts and assets the paid account can reuse, so the story does not fork." },
      { title: "Send them somewhere", text: "Every burst of attention needs a page. The homepage is rarely that page." },
    ],
    links: [
      { href: "/services/performance-marketing", label: "Paid social, judged by the pipeline" },
      { href: "/services/cro", label: "The page the bio should point at" },
    ],
    faqs: [
      {
        q: "Do you promise followers or a viral post?",
        a: "No. Followers are not a revenue line. We will show you the path from a post or a profile visit to a lead or a sale, and we will stop the formats that only produce reach.",
      },
      {
        q: "Which networks?",
        a: "The ones your buyers already use. For most of our clients that is Meta, and TikTok when the product or the audience is there. We do not open an account on a network to fill a grid in a proposal.",
      },
      {
        q: "Is organic social the same engagement as ads?",
        a: "It can be, and on Growth and Scale it should be. The profile, the creative, and the paid account need one offer. Splitting them is how the bio contradicts the ad.",
      },
    ],
    sections: [
      {
        heading: "Profile and feed",
        paragraphs: [
          "Social media optimization is the unglamorous part: the name, the category, the highlights, the link, the first three posts a stranger sees. Social content is what you publish after that, on a rhythm you can keep. Both exist to make the next click more likely, not to win a format.",
        ],
      },
      {
        heading: "Paid, in the same room",
        paragraphs: [
          "When Meta or TikTok ads are in the retainer, the organic work and the paid work share creative and offer. Performance marketing owns the budget and the optimization. Social owns the profile a person checks before they believe the ad.",
        ],
      },
    ],
  },
  {
    slug: "white-label-seo",
    name: "White-label SEO",
    nav: "White-label",
    title: "Your agency’s name on the search work",
    description:
      "White-label SEO for agencies. Deliverables in your brand, reporting you can forward, fulfillment that does not need your headcount. Digital Nyst.",
    lede: "You keep the client. We do the search work under your name. Deliverables, reports, and the day-to-day are branded as yours. We show up on a call only if you ask.",
    problem:
      "The agency sold SEO, and the bench is already at capacity. Rankings slip, the monthly report is late, and hiring a senior person takes longer than the client will wait. The alternative, a freelancer with no system, shows up in the quality.",
    includes: [
      "Technical, content, and authority work under your brand",
      "Reporting you can forward without rewriting",
      "A strategist who stays on the account",
      "Optional presence on client calls, off by default",
      "AI search included where the client’s category is being answered by models",
      "The same public retainers as a starting point, then scoped",
    ],
    steps: [
      { title: "Scope", text: "The client’s market, the promise you already made, and the reporting they expect." },
      { title: "System", text: "Audits, the page map, and a monthly rhythm your account manager can explain." },
      { title: "Deliver", text: "Work and a report in your template. Your logo. Your wording, where you have a house style." },
      { title: "Stay invisible", text: "We do not prospect your clients. The relationship stays yours." },
    ],
    links: [
      { href: "/services/seo", label: "What the search work actually includes" },
      { href: "/pricing", label: "Starter, Growth, and Scale" },
    ],
    faqs: [
      {
        q: "Will our client know?",
        a: "Not from us. Documents go out in your brand. We join a call only when you invite us, and we do not put our name on the work.",
      },
      {
        q: "Can you match our report format?",
        a: "Yes. Most agencies have a template their clients already know how to read. We fill it. If you do not have one, we use a plain monthly note: what shipped, what moved, what is next.",
      },
      {
        q: "What does it cost?",
        a: "The public tiers are the starting point: $999, $1,799, and $2,799 a month. White-label accounts are scoped on top of that, based on the client’s market and the volume of publishing. We will say the number before the work starts.",
      },
    ],
    sections: [
      {
        heading: "What your client experiences",
        paragraphs: [
          "A steady monthly rhythm. Technical issues that get fixed. A page map that prefers queries with commercial intent. Content that matches it. Rankings reported next to leads where the client has given access. If their category is being answered by AI Overviews or chat tools, that citation work is part of the same program, not a separate offer.",
        ],
      },
      {
        heading: "What you keep",
        paragraphs: [
          "The contract, the relationship, and the margin between our retainer and yours. We are the bench, not a second agency in the room. Accounts we would rather not put our name behind, we decline. That protects you as much as it protects us.",
        ],
      },
    ],
  },
];

export function getService(slug: string) {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Missing service: ${slug}`);
  return service;
}
