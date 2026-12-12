# Digital Nyst

Agency site for [digitalnyst.com](https://digitalnyst.com). Astro, static output, deployed on Vercel.

```bash
npm install
npm run dev
npm run build
```

Old URLs redirect permanently: `/index.html` → `/`, `/seo.html` → `/services/seo`, `/privacy.html` → `/privacy`.

## Before launch

Edit only `src/data/owner-metrics.ts` to confirm the US dental clinic and local pest-control figures. Those are the only metrics on the site that are estimates. Every other number comes from confirmed work.

Real team photos and permitted testimonials, if you add them later, go in `src/data/site.ts` (`team` and `testimonials`). Leave both arrays empty until then.

The wordmark is `src/components/Logo.astro` and `public/favicon.svg`. Swap them if a final logo file is supplied.

Confirm `www.digitalnyst.com` redirects to `https://digitalnyst.com`.

## Storefront images

`design-mocks/stores/` are the Shopify homepages. Regenerate screenshots with `npm run capture` (needs Chrome). Brand images (favicon, Open Graph) regenerate with `npm run og`.
