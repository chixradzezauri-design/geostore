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

## Stage 02 — reversible rollout foundation
- Preserve the pre-feature design as an explicit legacy state, separate from discovery and fast. All new visual changes must be gated and scoped; legacy must not acquire new UI or CSS.
- Published siteSettings.shoppingMode.enabled must be strictly true to enable modes; missing or invalid values default to legacy. Customer local preference and unpublished admin drafts cannot activate the feature.
- Existing published storefront load/refresh and confirmed publish update the rollout state. Do not introduce a separate API or schema migration.
- Planned admin UI: Visual Studio > Shopping modes, with a clear on/off control and explicit publish action. Disabling restores legacy presentation without changing product data, user state, or saved mode preference. Keep legacy layout tokens and sections intact. Do not claim the control is available until integrated and verified.
- First load without verified config remains legacy. Existing public config refresh cadence applies; remote changes are not guaranteed instantaneous or offline.
- This commit wires the gate and initial preference into App and adds focused tests. Mode switch UI and visual implementation remain pending.

## Stage 03 — accessible mode switch
- Shared Header renders a two-button control on the store only, hidden when the main menu or blocking overlay is active; the control returns null for legacy mode or a missing callback (including existing visual-editor previews).
- Native buttons expose pressed state and keyboard focus, with Georgian/English/Russian labels, 44px minimum tap height, and component-scoped styles.
- App validates the published enable gate and selection before updating in-session preference, then attempts a dedicated localStorage write. No commerce callbacks or route changes occur.
- Added source-level integration guards; real browser visual and interaction checks with the feature enabled remain required. Fast-mode layout and the admin enable/disable UI are not yet implemented.

## Stage 04 — preference lifecycle
- Existing initialization reads only the dedicated validated preference, and the selection handler keeps working in memory if persistence fails.
- Synchronize mode across tabs in the same browser storage area, ignoring unrelated keys and stale event payloads. Remove the listener on unmount. If reads are blocked, preserve in-session state.
- Clearing or invalidating the preference falls back to discovery when enabled; disabled published settings always resolve to legacy. No account or cross-device preference synchronization is introduced.
- Added four unit cases and one source-level integration guard. Actual reload/tab/legacy browser regression remains a release gate.

## Stage 05 — discovery visual layer
- Added isolated CSS for the existing hero, collection cards and published banners, with a restrained violet accent, softer surfaces, responsive typography and reduced-motion rules. No catalogue items, images, prices, promotional text, section order or purchase logic were replaced.
- Explicit editor typography, button, border radius and shadow tokens remain first in the relevant declarations. The legacy state and editor preview do not match the discovery selectors.
- Three automated CSS contract tests added. Exact visual match to the concept, enabled-mode screenshots, contrast and responsive browser verification remain pending; dedicated character/animation behavior belongs to stage 08.

## Stage 06 — fast shopping presentation
- Fast mode puts category, filter and product groups first in actual DOM order; all other published groups and attached custom blocks remain accessible afterward. Legacy/discovery and editor preview keep the configured order. No new product data or duplicate commerce state.
- Existing header search remains visible in fast mode. Scoped compact card and responsive grid rules target the live fast storefront only (5/4/3/2 columns by viewport, one on very narrow screens or a single result). Keep wishlist, comparison, price, availability and variant selection controls.
- Four automated contract tests added. Fast-mode browser layout and interaction checks remain pending; stage 07 covers filter/quick purchase optimization and stage 08 covers decorative asset gating. No production deployment.

## Stage 07 — stock filtering and safe quick add
- Fixed stage 06 CI failure: keep the existing CHROMA search predicate prefix and append the fast condition, preserving both old and new assertions without removing the existing regression test.
- Fast mode adds an in-stock-only filter on verified catalogue data, composed with current price/category/search filters and cleared by reset. No changes to discovery/legacy filtering when inactive.
- Only verified, in-stock, priced, non-clothing/footwear products with no variant options qualify for direct add via the shared addToCart handler; other items retain the existing details and variant selection. No checkout bypass.
- Added three tests; CI and real browser verification are still required. Size/color/brand filters are not added in this stage.

## Stage 08 — character and decorative motion isolation
- Enabled fast mode prevents automatic lazy mounts for storefront mascot, flash/product/search context cards, cart/wishlist empty-state characters, and success reactions; keep plain status/toast text and all commerce functions.
- Discovery and legacy preserve published character settings, including reduced-motion handling already provided by the mascot. Existing owner/settings-authorized explicit character test remains available, including in fast mode; it is an intentional exception to automatic suppression.
- Scoped fast styles reduce decorative motion on hero, banners, category cards, image overlays and flash timer reveal; countdown computation, sale deadlines, controls and admin preview are unchanged. Assets already loaded in another mode are not unloaded from browser cache.
- Three automated regression contracts added. Actual network and motion measurements and enabled-mode browser validation remain pending.

## Stage 09 — responsive hardening and enabled-mode browser coverage
- Compact product media controls use separated 44px targets with protected badge width. Long product/vendor/tag strings and switch labels wrap rather than expand their container.
- Added an isolated published-config browser fixture, reusing deterministic purchase products and blocking writes to live services. Integrates Chromium widths 320/375/640/768/1024/1440 and WebKit 390 into the existing responsive workflow (no separate deployment).
- Checks both enabled modes, bounds, fast grid columns, search, DOM order, stock filtering, persistence and disabled published rollback. These browser checks are newly committed, not yet executed successfully; fix any failures before approval.

## Stage 10 — owner-controlled mode rollout / rollback
- Visual Studio (main storefront, not campaign-only editor) displays published versus draft mode state. Owner chooses dual modes or returns to legacy presentation; both choices mark the existing draft dirty, require save and confirmed publish, and honor save/publish/restore locks.
- Reuses the existing validated snapshot and authorized publish RPC; no schema, migration, live database write, or new deployment is needed for subsequent mode changes after code release. The full saved draft is published, not just the toggle; a historical design version uses the existing version history separately.
- Published mode status is passed from App through AdminDashboardPro; the setting is not taken from local preferences. A confirmed disabled gate restores the existing storefront layer on next configuration refresh. Existing visitor preference is retained.
- Added three integration contract tests; admin browser save/publish/rollback and responsive enabled-mode results remain release gates. No live production change.
