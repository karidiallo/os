# MR.X 6 — GitHub Pages
1. Export backup from old app. Create Supabase project; run `supabase/schema.sql` in SQL Editor. Create confirmed user in Authentication and disable public signup.
2. Push files to GitHub main branch (include hidden .github). Settings > Pages > Source: GitHub Actions. Public repository may be required on free plan. Never commit personal backups or secrets.
3. Open Pages URL, enter project URL and publishable/anon key, Save & connect, sign in. Import backup after login. Verify cloud row and second device.
4. Install Supabase CLI; `supabase login`, `supabase link --project-ref YOUR_REF`, `supabase functions deploy jarvis --no-verify-jwt`. Function verifies user token itself. Set secrets in Edge Functions dashboard: APP_ORIGIN=https://YOURNAME.github.io (no repository path), JARVIS_OWNER_ID=UUID from Authentication Users, AI_API_KEY, AI_MODEL (optional), AI_BASE_URL (optional OpenAI-compatible provider). Never commit secrets.
5. Test JARVIS with non-sensitive sample data first. API usage billed separately.

Limitations: existing vanilla JS and JSONB snapshot retained; no React migration, realtime, relational schema, encrypted local cache or persistent AI chat. Login gate is UI only; RLS protects remote data. Local browser storage is not encrypted. No live deployment tests performed. Export backups before switching devices or accounts.
