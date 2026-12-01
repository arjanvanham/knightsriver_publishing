# Card viewing, occasions, and writing suggestions

Each existing `/product/<slug>/` URL now holds the gallery, printed-card details, message ideas, and artwork notes. Marketplace ordering stays on the original Etsy/eBay listings.

## Content editing

- `src/data/products.json`: product names, original descriptions, images, back-verse references, and shop links. `displaySrc` preserves the border-free artwork presentation; the original scans remain available.
- `src/data/cardDetails.ts`: suggested occasions, original message suggestions, viewing notes, and sourced artwork stories. Occasions are editorial suggestions, not printed greetings. Cards remain blank inside.
- Image labels distinguish front, back, and open card. Open-card scans show the outside spread; they are not inside-message previews.

## Research (30 November 2026)

Historical stories are paraphrased and linked to the relevant museum record on each page:

- Vermeer, Christ in the House of Martha and Mary: National Galleries of Scotland, https://www.nationalgalleries.org/art-and-artists/5539/christ-house-martha-and-mary-about-1654-1656
- Rembrandt, Christ with Arms Folded: The Hyde Collection, https://emuseum.hydecollection.org/objects/50/christ-with-arms-folded
- Rembrandt, Christ Preaching / The Hundred Guilder Print: The Metropolitan Museum of Art, https://www.metmuseum.org/art/collection/search/371732
- Rembrandt, The Ascension of Christ: Alte Pinakothek, https://www.sammlung.pinakothek.de/en/artwork/ma4dknEGrO

Other pages use original, explicitly labeled viewing notes about visible details. No unverified dates, locations, or provenance were added. Similar titles can refer to different artworks; match the image before adding another story. Catalog names and historical labels on the printed products are preserved.

Back-verse corrections were checked against the original photographed card backs: card12 Revelation 1:18, card6 Revelation 21:4, card5 Revelation 3:21, card4 Isaiah 9:6. Full verse wording remains available in the back image instead of being re-transcribed.

## Interaction checks

Run `pnpm validate` and `pnpm check:launch`. Browser QA should cover:

- Search, artist, and occasion filters together; empty results; clear/reset; incoming occasion links.
- Full-screen front/open/back images; single-image set; two-image card; zoom and scroll; previous/next wrapping; keyboard arrows; Escape and focus restoration.
- Back shortcut (including card11, whose second image is the back).
- Message occasion switching, copy success, and the manual-selection fallback where clipboard access is unavailable.
- Desktop and narrow mobile layouts, including modal controls and long product titles.

The full-screen viewer uses a native dialog. Original image links and all message suggestions remain usable without JavaScript. No accounts, storage, or external message-generation service are involved.
