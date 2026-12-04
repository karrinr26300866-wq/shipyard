# ShipYard

A product-catalog storefront built with Next.js and TypeScript.

- GitHub Pages URL: https://karrinr26300866-wq.github.io/shipyard/
- Lighthouse Performance (mobile): 100 on the production static build's
  Wave Runner product page (Lighthouse 13.7.0).

The Lighthouse score was measured against the production static export served
locally at `/shipyard/products/wave-runner/`. GitHub Pages currently returns
404; set the repository's Pages source to **GitHub Actions** and merge the
deployment workflow into `main` to publish the URL above.

![Lighthouse mobile Performance report showing a score of 100](./lighthouse-mobile.png)

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000/shipyard/ in your browser.

## Build

```bash
npm run build
```

This creates the static site in `out/` for GitHub Pages.

Browse the catalog, open product detail pages, and see the storefront's
responsive product images, self-hosted font, lazy-loaded reviews, and
page-specific metadata.
