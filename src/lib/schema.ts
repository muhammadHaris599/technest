import { site, absolute } from "../data/site";
import type { Faq } from "./types";

export function organization() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    slogan: site.tagline,
    description: site.description,
    email: site.email,
    telephone: site.phone,
    logo: `${site.url}/icon-512.png`,
    image: `${site.url}/og.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.street}, ${site.locality}`,
      addressLocality: site.city,
      addressCountry: site.countryCode,
    },
    areaServed: [
      "United Kingdom",
      "United States",
      "United Arab Emirates",
      "European Union",
      "Pakistan",
    ].map((name) => ({ "@type": "Place", name })),
    knowsAbout: [
      "Search engine optimization",
      "Answer engine optimization",
      "Generative engine optimization",
      "Local SEO",
      "Performance marketing",
      "Conversion rate optimization",
      "Shopify development",
      "Lead generation",
      "Email marketing",
    ],
  };
}

export function website() {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en",
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function faqPage(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function serviceNode(name: string, description: string, path: string) {
  return {
    "@type": "Service",
    name,
    description,
    url: absolute(path),
    serviceType: name,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: "Worldwide",
  };
}

export function articleNode(opts: {
  headline: string;
  description: string;
  path: string;
  date: string;
}) {
  return {
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.date,
    dateModified: opts.date,
    inLanguage: "en",
    mainEntityOfPage: absolute(opts.path),
    image: `${site.url}/og.png`,
    author: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function offerCatalog() {
  return {
    "@type": "OfferCatalog",
    name: "Monthly retainers",
    itemListElement: [
      { name: "Starter", price: "999" },
      { name: "Growth", price: "1799" },
      { name: "Scale", price: "2799" },
    ].map((plan) => ({
      "@type": "Offer",
      name: `${plan.name} retainer`,
      price: plan.price,
      priceCurrency: "USD",
      url: absolute("/pricing"),
      availability: "https://schema.org/InStock",
    })),
  };
}

export function graph(extra: object[] = []) {
  return {
    "@context": "https://schema.org",
    "@graph": [organization(), website(), ...extra],
  };
}

export function jsonLd(extra: object[] = []) {
  return JSON.stringify(graph(extra)).replace(/</g, "\\u003c");
}
