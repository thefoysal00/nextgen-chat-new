# Architecture

Browser -> Cloudflare Worker (Next.js via OpenNext) -> Supabase (Auth, Postgres + RLS, Realtime)

## Rules
- RLS protects every private table. The browser uses only the publishable key.
- The secret key is used only in server code, after a role check.
- Admin access is checked on the server, never only in the UI.
- Proposed: 18+ only (to be confirmed before Stage 2).

## Planned folder structure (folders are created in their stage)
    src/app/(public)/       home, privacy, terms, safety          Stage 4
    src/app/(auth)/         sign-up, login, reset-password        Stage 3
    src/app/(app)/          profile, discover, matching, settings Stage 5
    src/app/(app)/chat/     text chat                             Stage 6
    src/app/admin/          admin dashboard                       Stage 7
    src/app/api/            backend route handlers                Stage 3+
    src/components/         shared UI                             Stage 4
    src/lib/supabase/       browser and server clients            Stage 3
    src/i18n/               bn and en text                        Stage 4
    src/middleware.ts       session refresh, protected routes     Stage 3
    supabase/migrations/    SQL tables and RLS                    Stage 2
    tests/                  tests                                 Stage 8

Note: use middleware.ts, not proxy.ts. Check OpenNext support for proxy.ts before changing.
