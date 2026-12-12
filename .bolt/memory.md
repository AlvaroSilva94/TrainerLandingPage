# Project memory

## Product intent & audience

- Course/registration app backed by Supabase: visitors browse and register for courses; registrations persist to a Supabase database.
- Audience includes a trainer who receives email notifications of new registrations (via Resend; requires Resend key + trainer email configured as secrets in the Supabase dashboard — app works without them, saving registrations to DB regardless).

## Brand personality & voice

- Not yet inferred beyond `.bolt/prompt` instructions existing.

## Visual design & UX direction

- Config-missing state: app must not render blank; show a small yellow warning banner explaining courses won't load until configuration is present.
- Global error boundary: friendly "something went wrong" screen with a reload button instead of a silent crash.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react icons, `@/` path alias to `src/` (per `.bolt/prompt`; not restated further).
- Supabase config lives in `.env`, which is gitignored by design — this caused blank pages when cloning from GitHub. Fix pattern: read config defensively so the app renders without it.
- `.env.example` committed to GitHub; local setup is `npm install && cp .env.example .env && npm run dev`. Note: the example must not contain real secrets; only the public Supabase URL/anon key style values if non-sensitive.
- Sensitive values (Resend key, trainer email, any Supabase secrets) belong in Supabase dashboard secrets, never in memory, `.env.example`, or the repo.
- README documents the three-step local setup.
- Build and type checks pass after these changes.

## Open questions & assumptions

- Assumed the values placed in `.env.example` are safe to commit — verify they are public (anon) keys, not service-role secrets.
- Whether trainer notifications should degrade more visibly when Resend secrets are unset is unresolved.
- No explicit brand/design system defined yet beyond general quality expectations in `.bolt/prompt`.