# GEOSTORE ULTRA 3D — approved reference, 2026-12-08
Stage 1 only: opt-in draft renderer, strict CSS scope, legacy restoration, initial palette, existing header/search, hero shell, services and cards. No live settings, database, checkout handlers, product or category records changed.

The supplied reference uses a near-black/navy canvas, purple glass/metal panels, luminous violet controls, a gold halo, a character and staged product artwork, a two-row desktop header, a service strip directly beneath the hero, compact image tiles and a two-column phone catalogue. The supplied mockup is not proof of inventory, discounts, warranty, shipping, returns or support hours. Preserve the actual catalogue and existing service policies.

Next implementation gates:
- Dedicated hero artwork without baked-in words or fabricated products, responsive image framing and readable Georgian text.
- Exact desktop and phone header/nav geometry, real routes/actions, accessible labels and touch targets.
- Service strip placement, actual category/photo tiles and responsive live product/offer cards.
- Separate ULTRA editor overrides, rather than reading legacy element colors. Verify custom section geometry and shopping modes.
- Audit catalogue, detail, cart, checkout, wishlist, profile, footer, all menus and overlays; ensure legacy renderer and admin never inherit ULTRA CSS.
- Browser comparison against the approved reference at 320, 375, 390, 430, 768, 1024, 1440 and 1536 CSS pixels; editor viewport tests; reduced motion, keyboard, no horizontal overflow, contrast, real commerce regression and build/security checks.
- Accumulate on this branch/draft PR. No production merge or publish without explicit owner approval. A branch push may trigger configured automatic CI/preview; do not manually deploy.

Stage 1 intentionally does not claim full visual parity or a finished design.

## Stage 2
Two-row ULTRA header, real search submission and retained photo search, account/register, counts, real department shortcuts, actual eligible deals, tracking/support; responsive header and hero layout, localized default reference copy, warm halo and service strip under visible hero. No fake video, PRO entitlement, stock, warranty or service-hour claims. Existing published campaign remains authoritative. Reference character/product artwork still outstanding. Stage 1 CI: 1796 passed, four source-contract tests failed on changed conditional strings. Updated those tests to require the extended behavior and added ULTRA-specific source/CSS guards. Re-run all tests before release.

## Stage 3 — reference artwork
The source crop isolates the character, gold halo and product podiums from the owner-supplied mockup; no mock navigation, text, price or offer badges are included. The committed WebP (400 × 203, 5,576 bytes) is a deliberately compressed draft derivative, not the final high-resolution desktop asset. It is loaded only for ULTRA's non-campaign hero. Campaign slides remain real and authoritative; the old theme's hero image is stored and restored on exit. The same local asset uses independent mobile framing and a readability gradient. Error handling hides the failed image, leaving the dark hero surface. No runtime third-party fetch. No assertion of inventory or 3D animation. Higher-resolution artwork and actual browser visual QA remain gates. Stage 2 Build Check, security audit, CodeQL and performer review succeeded; browser smoke not complete when checked.

## Stage 4 — category and subcategory tiles
Added scoped compact photo-first tiles with eight desktop columns at wide widths, four/six at intermediate widths and three on phone, while preserving the fast-shopping grid and owner-configured section visibility/order. ULTRA inherited default order places categories before offers; custom orders remain intact. Existing owner-uploaded images take priority; matching existing local category artwork is used when available; otherwise an icon is retained, including failed image load. Actual category identities, parent IDs, counts, links and keyboard handlers are unchanged. No catalogue additions or fabricated category names. Subcategory panels retain their real parent-specific navigation and receive independent dark/violet styling. Stage 3 build had 1805 passing tests and one source-contract mismatch after extending campaign lazy loading to ULTRA; updated the assertion to require the extended guard. New browser and CI results remain release gates.

## Stage 5 — catalogue and real offers
ULTRA-only catalogue and offer cards, original images with contain framing, five wide columns and two on phones, conservative numeric discounts from actual positive base prices, violet actions and existing wishlist callback on flash cards. Variant selection, stock gating, product routes, ratings, comparison, fast add, pagination and real sale eligibility retained. Default campaign grid applies only to inherited layout; explicit campaign choices remain in settings. No fictitious products or prices. No nonfunctional carousel controls. Stage 4 passed all 1809 tests; stage 5 tests and visual verification pending.
