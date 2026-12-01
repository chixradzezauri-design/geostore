# GEOSTORE — Dual Shopping Mode
Design direction approved 2026-12-01. One feature branch and one draft PR; no production merge or deployment until explicit release approval.

## Baseline and integration boundaries
- App.jsx owns shared commerce, auth, catalogue and routing state. Preserve these and do not key/remount the storefront by mode.
- Header.jsx provides the shared desktop/mobile navigation; mode switch will be accessible and translated (ka/en/ru).
- StoreView.jsx already owns filters, product variants, flash sales, pagination and visual editor styling. Reuse the existing product and checkout callbacks and live inventory.
- App.jsx renders the lazy CharacterMascot; StoreView also has a lazy CharacterContextCard. Gate decorative mounts in fast mode, without removing their existing admin settings.
- Discovery is the default and must retain existing storefront behaviour. Fast is an opt-in presentation preference, not another commerce backend.
- Store only a validated mode in a separate versioned local preference key. No database changes or account synchronization in the initial phase. Storage failure must not prevent in-session switching.
- Illustrative product prices, stock counts and promotions in the concept image are not catalogue data.
- Keep admin workspace, visual editor preview, accessibility (including reduced motion), SEO routes, cart, wishlist, checkout and stock validation intact.

## Stages
1. Baseline source inventory and isolated branch.
2. Pure mode model and preference tests, then integration into App state.
3. Accessible responsive switch, with Georgian/English/Russian labels.
4. Preference restoration and failure-safe in-session switching.
5. Discovery visual layout with existing published section settings.
6. Compact fast-mode layout, scoped styles and existing search.
7. Filter/pagination/product-card consistency and variant-safe quick cart.
8. Decorative animation gating and reduced-motion support.
9. Responsive desktop/tablet/mobile checks.
10. Admin enable/default controls with safe normalization and editor isolation (design and schema review before changes).
11. Full regression: npm test, build, browser smoke, real inventory/variant/cart/checkout, account and visual editor; compare asset loading.
12. Review all staged changes, verify CI and deployment readiness, obtain explicit approval before production.

## Current scope
Initial model and tests only. No existing source file, schema, Vercel setting or live storefront is changed by this commit. Full audit, runtime integration, CI and release checks remain pending.
