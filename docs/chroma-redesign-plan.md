# GEOSTORE CHROMA — approved storefront redesign

Owner approved the CHROMA visual concept on 2026-12-01. The reference is the generated side-by-side desktop/mobile mockup in the approval conversation, not a live screenshot. Sample products, prices, discounts, and countdowns are illustrative and must never be seeded into commerce data.

## Stage 01 — read-only source baseline
- Base main: 671963b5ba292864ac203177ffe836037c096973 (approved admin Studio redesign, PR #175).
- React 18 / Vite 6; existing Node test and production build scripts.
- Presentation: src/components/Header.jsx, StoreView.jsx, StorefrontFooter.jsx; App.jsx owns commerce/auth orchestration. StoreView renders actual section groups in configured DOM order and provides product detail dialog.
- Existing theme engine: src/utils/storefrontVisualDesign.js, signature2026Design.js; StorefrontVisualEditor.jsx and StorefrontDesignTemplates.jsx reuse the real storefront. Keep responsive overrides, custom sections, media, copy, section visibility, product ordering, individual styles, draft/publish and version history.
- CSS import order: src/main.jsx loads legacy/index, responsive compatibility, admin CSS slots, designSystemV2.css, videoAuditMobileAdmin.css, storefrontVideoRedesign.css. Resolve cascade conflicts only inside the new storefront scope; preserve existing admin appearance.
- Existing responsive smoke workflow uses Chromium and WebKit against built SPA. Extend with CHROMA visual and interaction fixtures. Baseline runtime/browser screenshots and exact-head test results not yet verified.

## Approved CHROMA direction
- Royal Indigo #242D74, Silk White #F7F6F2, Lime Silk #D9ED93, Graphite #191B25, Lavender Mist #E7E8F5, Pure White #FFFFFF. Indigo/white primary CTA; graphite on lime for contrast.
- Distinctive diagonal editorial hero with actual configurable imagery and copy; compact header; category photo tiles; indigo flash-sale band; 4–5 desktop product columns; consistent photo geometry, visible prices, favorites and cart.
- Mobile: independent hero composition, full-width search, two category/product columns where safe, flash-sale cards reflow based on width, fixed navigation with safe-area padding, reachable cart and filter sheet. No text overlap; touch targets at least 44 CSS px. Stickers have device-specific placement; reduced motion and no obstruction.
- Preserve Georgian, English and Russian text, real currency formatting and all existing commerce data. Use a Georgian-capable font stack; test long strings. Keep recently approved admin Studio design unchanged.

## Accumulation and release gates
1. Establish baseline and single isolated draft PR; automatic branch deployment disabled.
2. Add scoped CHROMA design tokens and preset/normalization coverage without activation.
3. Header/nav and hero/banners, then flash sale, categories and filters.
4. Product cards/detail, cart/checkout, account/auth UI; stickers/characters and editor parity.
5. Responsive/browser tests at 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 CSS px; keyboard, focus, reduced motion, long translations, accessibility, image loading, layout and modal layering.
6. Run full CI/build/security and existing isolated Supabase contract tests as applicable, exact-head evidence; no production writes. Review actual screenshots and compare with reference.
7. Explicit owner approval before any merge or Production release. One controlled final Preview if authorized; no intermediate Vercel deploys. Preserve existing published design and allow safe rollback.

## Do No Harm
Do not modify order/pricing/stock rules, checkout handlers, auth/MFA, permissions, RLS, database schema or records, synchronization, SEO routes, or existing admin features as part of this visual redesign. No live settings publication. Keep old design available until the owner approves activation. No claim of completed runtime verification before evidence exists.
