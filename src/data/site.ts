export const site = {
  name: "Digital Nyst",
  url: "https://digitalnyst.com",
  email: "hello@digitalnyst.com",
  phone: "+923077100846",
  phoneDisplay: "+92 307 7100846",
  whatsapp: "https://wa.me/923077100846",
  street: "House no 75, LDA",
  locality: "Gulberg 3",
  city: "Lahore",
  country: "Pakistan",
  countryCode: "PK",
  calendly:
    "https://calendly.com/mharisaly59/30min?hide_event_type_details=1&hide_gdpr_banner=1",
  formspree: "https://formspree.io/f/mqedooql",
  description:
    "Digital Nyst builds revenue machines: search, paid media, websites, and follow-up engineered for predictable scale.",
  tagline: "We build revenue machines.",
  published: "2026-12-12",
  googleVerification: "8RTL31qt-T0Wv2hCXWF25re16GE_orqNSXKV0_oPdZk",
  launchesVerification: "647cbbbb5e79fa995b44be5c67745e9e",
} as const;

export const formServices = [
  "SEO",
  "CRO",
  "SMM",
  "SMO",
  "SEM",
  "AEO",
  "GEO",
  "Lead Generation",
  "Shopify Development",
  "WordPress Development",
  "Ecommerce Development",
  "Custom Web Development",
  "Email Marketing",
  "White-label SEO",
] as const;

/**
 * TODO(owner): add real team members when portraits and bios are cleared.
 * Leave this empty until then. Do not use stock photos.
 * Item shape: { name, role, photo, alt }
 */
export const team: { name: string; role: string; photo: string; alt: string }[] = [];

/**
 * TODO(owner): add testimonials only with written permission, a full name, and a role.
 * First-name-only quotes stay off the site.
 * Item shape: { quote, name, role }
 */
export const testimonials: { quote: string; name: string; role: string }[] = [];

/**
 * TODO(owner): if a final logo file is supplied, replace src/components/Logo.astro
 * and public/favicon.svg. The current mark is an original wordmark for the rebuild.
 */

/**
 * TODO(owner): confirm www.digitalnyst.com DNS redirects to https://digitalnyst.com.
 */

export const nav = [
  { href: "/case-studies", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/pricing", label: "Pricing" },
  { href: "/insights", label: "Insights" },
] as const;

export function absolute(path: string) {
  return new URL(path, site.url).href;
}
