# Flash PRO stage 8 — read-only Production preflight (2026-12-11)

- Production metadata inspection found the private schedule table with RLS enabled, no anon/authenticated direct SELECT/INSERT/UPDATE/DELETE privileges.
- Existing public flash apply/schedule endpoints are invoker wrappers; their privileged private handlers check owner identity and admin app_metadata. Anonymous execution is denied. The legacy two-argument apply wrapper delegates to the guarded three-argument handler.
- Exactly one active starter job and one active expiry job, both every minute. Last 24 hours at inspection: 1440 successful runs and zero failures for each; this measures execution, not actual product restoration.
- Live expiry function handles legacy campaigns and product-level expiry; preserve it.
- Privileged flash mutation handlers do not contain an explicit AAL2 requirement. Do not assert server-enforced MFA for these RPCs. Review with owner MFA rollout and isolated authorization contracts before any database hardening; no Production SQL mutation or live price-write test performed.
- Stage 8 frontend: require session bound to mounted admin identity before immediate write; never fallback to anon; reject malformed count acknowledgement; avoid claiming failure/success on ambiguous response.
- Fix stage 7 regression: remove redundant CSS targeting preview frame from admin chrome. Existing inline width cap remains. Keep existing isolation test unchanged.
