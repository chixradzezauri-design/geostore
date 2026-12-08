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
