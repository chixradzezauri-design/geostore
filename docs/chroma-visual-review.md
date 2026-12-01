# Stage 20 — CHROMA visual review

The stage 19 commit 526e824f8416d28182770a694703ee52eb01a032 passed all 1,618 automated tests and the production build. CI reported initial JS/CSS 2,043,767 bytes (369,290 gzip estimate), total 4,358,769 bytes (799,018 gzip estimate). These are output sizes, not measured page-load timings.

A dedicated actual-built-app screenshot step is added before the full browser scenario suite. Chromium: 390, 768, 1440 px. WebKit: 390 px. Captures storefront, detail, cart, checkout and phone filters. GitHub Actions retains the resulting chroma-visual-review artifact for seven days. No live publication, real purchase or database mutation is authorized. Fixture product names and images are not the production catalogue.

Do not treat this commit as visual acceptance. The latest-head CI must finish, screenshot artifact must be reviewed, and any defects corrected before requesting explicit production approval. Earlier concept drawings are not proof of the rendered site. The separate deals bottom-navigation item and exact diagonal lime hero accent from the original concept remain unverified/not implemented as originally proposed; do not claim exact mockup parity.
