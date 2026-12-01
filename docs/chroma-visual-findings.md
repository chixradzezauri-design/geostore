# Stage 20 visual follow-up

Actual artifact 15465120526 from f3948155869705d61b0afa9fa7376867b03d2212 contained 18 PNG screenshots (Chromium 390/768/1440, WebKit 390). The dedicated screenshot job succeeded. Reviewed desktop and phone storefront plus phone product detail. Synthetic catalogue placeholders are expected.

Observed: a single flash card filled the full desktop width vertically; legacy hero gradient washed out the image; separate mobile deals shortcut absent; mobile filter button inherited pale legacy colors. This commit changes those defaults (not explicit campaign layouts), introduces an eligible-only deals shortcut and a lime diagonal accent on wide hero, and adds top-viewport capture and navigation assertions.

These are code fixes, not verified final rendering. Review new screenshot artifact and all latest-head checks before merge or publishing.