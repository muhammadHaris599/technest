import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://digitalnyst.com",
  trailingSlash: "never",
  compressHTML: true,
  build: {
    inlineStylesheets: "auto",
  },
  redirects: {
    "/seo.html": { status: 301, destination: "/services/seo" },
    "/privacy.html": { status: 301, destination: "/privacy" },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/thank-you"),
      serialize(item) {
        const path = new URL(item.url).pathname;
        if (path === "/") item.priority = 1;
        else if (path.startsWith("/services") || path.startsWith("/case-studies")) item.priority = 0.8;
        else item.priority = 0.6;
        return item;
      },
    }),
  ],
});
