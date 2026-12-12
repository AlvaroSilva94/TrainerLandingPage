# Project memory

## Product intent & audience

- Course/registration site for a trainer: visitors browse courses and register; a trainer receives email notifications of new registrations (via Resend edge function).
- Course catalog is static, sourced from `src/data/courses.ts` (six courses currently). Editing that file is the way to change offerings — no database.

## Brand personality & voice

- Not yet inferred beyond `.bolt/prompt` instructions existing.

## Visual design & UX direction

- Config-missing state: never render blank; show a small yellow warning banner explaining what won't work until configuration is present.
- Global error boundary: friendly "something went wrong" screen with a reload button instead of a silent crash.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react, `@/` alias (per `.bolt/prompt`; not restated further).
- Migrated away from Supabase DB: courses now come from `src/data/courses.ts`; hooks and pages read from it; site works fully offline/no backend.
- Email edge function no longer queries the DB — it receives course details directly in the registration form submission. Removed `@supabase/supabase-js` dependency.
- Registration data is not persisted anywhere; the trainer email is the sole record of each registration (accepted trade-off).
- Env vars renamed to `V_SUPABASE_URL` and `V_SUPABASE_ANON_KEY` (kept names, repurposed for the Resend email function config). Needed only for notifications; site works without them. Secrets live in Vercel/Supabase dashboard settings, never in the repo or `.env.example`.
- `.env.example` committed with placeholder names only; README documents local setup and required Vercel settings.
- Build and type checks pass after the migration.

## Open questions & assumptions

- Kept Supabase-named env vars for the email function even though no DB is used — names may be confusing; renaming further is possible.
- No visible degradation/confirmation path defined yet for when email secrets are unset (user just sees the site working; registrations silently go nowhere).
- Whether the client should get any confirmation that the notification email succeeded is unresolved.