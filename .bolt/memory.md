# Project memory

## Product intent & audience

- Course/registration site for a trainer: visitors browse courses and register; the trainer is notified of new registrations by email (via Resend edge function).
- Course catalog is static, sourced from `src/data/courses.ts` (six courses currently). Editing that file is the way to change offerings — no database for courses.

## Brand personality & voice

- Not yet inferred beyond `.bolt/prompt` instructions existing.

## Visual design & UX direction

- Config-missing state: never render blank; show a small yellow warning banner explaining what won't work until configuration is present.
- Global error boundary: friendly "something went wrong" screen with a reload button instead of a silent crash.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react, `@/` alias (per `.bolt/prompt`; not restated further).
- Migrated away from Supabase DB: courses come from `src/data/courses.ts`; site works fully offline/no backend.
- Email edge function no longer queries the DB — it receives course details directly in the registration submission. Removed `@supabase/supabase-js` dependency.
- Registration data is not persisted anywhere; the trainer email is the sole record of each registration (accepted trade-off so far).
- Email sending requires a Resend key and trainer email address set as secrets in the Supabase dashboard; without them, registrations complete but no email is sent.
- Env vars named `V_SUPABASE_URL` and `V_SUPABASE_ANON_KEY` (kept names, repurposed for the Resend email function config). Secrets live in dashboard settings, never in the repo or `.env.example`.
- `.env.example` committed with placeholder names only; README documents local setup and required Vercel settings.
- Client-side file saving ruled out: browsers cannot write to a server; no server-side persistence exists since the DB removal.

## Open questions & assumptions

- Proposal pending user decision: reintroduce a minimal registrations-only table as a persistence safety net alongside the email (courses stay in the file). Recommended, not yet approved.
- Kept Supabase-named env vars for the email function even though no DB is used — names may be confusing.
- No visible degradation/confirmation path when email secrets are unset; registrations silently go nowhere.
- Whether the client should get any confirmation that the notification email succeeded is unresolved.