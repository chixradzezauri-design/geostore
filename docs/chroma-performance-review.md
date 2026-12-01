# CHROMA stage 19 — performance, SEO and PWA review

- Retain existing public product/category sitemap, canonical HTTP catalogue handlers and anonymous-only projections. No changes to routing, indexing rules or database schema.
- Retain offline fallback-only service worker: no authenticated data, private orders, dynamic catalogue or application shell cached; no forced takeover of existing sessions.
- Retain hashed static asset cache and index/worker revalidation policy.
- Existing product/category/flash/gallery thumbnails already use lazy loading and asynchronous image decoding. CHROMA campaign images above the fold receive a high fetch priority only for the live first hero and when a product detail is not open. Lower-position campaign images load lazily; editor preview does not receive a priority boost. No image URLs or originals rewritten.
- Existing build measurement script is invoked after successful production build in CI; it reports initial and total JS/CSS raw and gzip-estimated sizes. It does not measure network time, LCP, CLS or INP. No performance percentage or live benchmark is claimed.
- Stage 18 Build check failed one outdated source assertion for the extended WebKit scenario signature. Updated the assertion and retained explicit checks for both classic and CHROMA phone scenarios.
- Stage 17 browser layout fixtures passed, but the real SPA step was cancelled by the newer commit. All release gates must be verified on the same final head. No production publication or live database mutation.
