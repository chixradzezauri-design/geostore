# Products Studio — 2026-12-10

34.77-second mobile video: catalogue cards 0–7s, editor and variants 7–16s, navigation and category filters 17–34s. The zero result for the women's subcategory is not evidence of incorrect stored categories. The existing filter includes children for a selected parent; no product reassignment is attempted.

Stage 1: read-only publication/stock filters, combined reset, actual loaded counts, larger uncropped thumbnail, compact layered cards and editor navigation, localized accessible photo picker. All existing mutation handlers, permission checks, stock variant IDs, product data, and upload validation remain in place. The quick-edit save behavior is explicitly described.

Pending: actual browser and mobile visual regression, functional tests for filters, upload and variant editing, further form/navigation and variant management design. Do not merge or deploy without owner approval.

Stage 2: first CI reported 1836 passes and 6 failures; five CSS assertions included the appended rules beyond unrelated section markers and the gallery visibility guard also rejected the hidden native picker. Restore original studio stylesheet and isolate products rules in its own imported stylesheet. Retain visible native file input. Add compact/card layouts with identical keyed rows, brand and inclusive price filters, deterministic sorting, direct child category shortcuts. New tests cover read-only facets and ordering. Full exact-head CI and browser verification remain pending.

Stage 3: stage 2 CI build passed 1845/1845, dependency audit, CodeQL, PostgreSQL and 3D review passed; responsive smoke still running at inspection. Add append-only size/color suggestions using the existing validated option handler, dimension filters that retain original row objects/IDs, full variant stock summaries, fixed palette swatches and explicit custom/matrix mutual exclusion feedback. No stock is distributed or saved by filters or presets; existing save, variant ID, stock preservation and RPC logic remain unchanged. Exact-head CI pending.

Stage 2 responsive smoke subsequently failed at the existing white catalogue surface assertion (computed transparent background color). Preserve explicit white base color beneath the existing gradient; no test assertion changes. Full browser rerun required.
