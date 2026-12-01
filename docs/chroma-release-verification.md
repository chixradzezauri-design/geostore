# CHROMA release verification — stage 18

Do not merge PR #176 or enable CHROMA in the published storefront until the final review and explicit approval.

- The stage 17 Build check reported two stale source-contract assertions in storefrontVideoRedesign.test.js, both expecting the previous responsive function arguments. The assertions now require explicit viewport synchronization. The independent responsive job built production CSS successfully and passed its layout fixture step; its real SPA step was still running when reviewed.
- Existing legacy and Signature scenarios remain enabled. Additional CHROMA fixture runs require an active published CHROMA scope (mocked configuration, not live publication).
- Chromium: Stage46 purchase and checkout at 390 and 1440; Stage49 account switching at 390. WebKit: Stage46 purchase and checkout at 390. These retain stock, variant-price, unavailable-item, invalid-contact, navigation, keyboard/focus and write-denial assertions; also verify CHROMA wishlist/comparison toggles and cart/checkout scoping.
- Stage49 covers cross-tab logout, account/cart ownership isolation, metadata privilege denial, private checkout data and recovery from a catalogue read failure.
- No live Supabase mutation, production order, credentials or deployment is authorized by these tests.
- Release gates: successful latest-head build, dependency audit, CodeQL, PostgreSQL checkout contract, isolated passkey auth and Chromium/WebKit browser smoke; review actual screenshot/preview, responsive widths and accessibility; confirm owner-only draft/save/publish and rollback; explicit Production approval.
- Remaining limitations: CI results are not equivalent to native device testing or real payment processing, and this document does not assert that the new tests have run or passed.
