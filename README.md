# Knightsriver Publishing

Independent Astro storefront adapted from The Cold Side's static architecture. All 13 existing products are preserved at their original `/product/card1/` through `/product/card12/` and `/product/assorted/` paths. Orders take place on Etsy or eBay; there is no local checkout, account system, database, or payment integration.

## Develop and validate

Use Node 24 and pnpm 11.25.0, matching the original project.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm validate
pnpm check:launch
```

`validate` checks Astro types, builds all 17 pages, and audits product routes, marketplace URL structure, local assets, metadata, internal links, anchors, and sitemap. `check:launch` additionally refuses missing marketplace links. These checks do not guarantee future marketplace availability.

## Edit the catalog

`src/data/products.json` contains each product's name, artist, images, verse reference (where found), the original short description, and exact `etsy` and `ebay` URLs. Optional image `displaySrc` values use self-contained SVG viewports to hide white bands without resampling the original JPEG artwork; the original `src` remains available for social previews. Images are stored locally in `public/images` so removal of WordPress will not break them. `docs/catalog-source.json` preserves the public WooCommerce import for reference. It contains product data only, no orders or customer records.

Both marketplace shops were inspected on November 30, 2026:

- Etsy: https://www.etsy.com/shop/Knightsriver
- eBay: https://www.ebay.com/usr/knightriverpublishing

Each listing was matched by product title within the relevant seller's active shop. Where available, the listing with quantity options is used. Christ in Gethsemane's eBay destination is a seven-card pack and is labeled explicitly. Prices, delivery promises, and stock levels are left to marketplace listings.

The crest favicon is a new typographic design, not a reproduction of the family coat of arms.

## Production deployment

The intended primary domain is **knightsriver.com**. **knightsriverpublishing.com** should permanently redirect to it, preserving path and query string. Both `www` variants should also redirect to the primary domain. DNS/domain changes are account-side work; no such changes have been made by creating these source files.

Source repository: [arjanvanham/knightsriver_publishing](https://github.com/arjanvanham/knightsriver_publishing).

Use the same Cloudflare Workers Static Assets architecture as The Cold Side. In Cloudflare Workers & Pages, connect the repository and select `main` as the production branch. Leave the root directory blank. Set the Worker name to `knightsriver-publishing`, Node version to `24`, pnpm version to `11.25.0`, build command to `pnpm validate`, and deployment command to `pnpm check:launch && pnpm exec wrangler deploy`. Set `NODE_VERSION=24`, `PNPM_VERSION=11.25.0`, and optionally `ASTRO_TELEMETRY_DISABLED=1` as build variables. Deploy the Worker and verify its preview before switching the domain. Keep existing WordPress orders and records backed up before retiring that installation.

Host redirects belong in Cloudflare Redirect Rules (not Static Assets `_redirects`). Configure sources `knightsriverpublishing.com`, `www.knightsriverpublishing.com`, and `www.knightsriver.com` to destination `https://knightsriver.com` + request path, status 301, preserving query strings. Keep mail-related DNS records intact.

`public/_redirects` maps old cart, checkout, account, shop pagination, and privacy URLs to appropriate catalog pages. The product URLs themselves remain unchanged. Old WooCommerce `?add-to-cart=` queries cannot create a cart on the new static site.

Before the domain switch: verify HTTPS, the domain redirects, each of the 13 product routes, marketplace destinations, and the 404 response. The existing live sites and The Cold Side are unchanged by this source project.
