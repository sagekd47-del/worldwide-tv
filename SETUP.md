# OTF〆 ONLY THE FAMILY — setup guide

This is the first working website build. The public site is static HTML/CSS/JavaScript (no Node.js or Vite build step). The secure features require your own Supabase project. The ZIP intentionally does not contain secret credentials.

## Files
- `index.html` — public bilingual website and recruitment form
- `login.html` — standalone bilingual Supabase member login
- `reset-password.html` — Supabase password recovery destination
- `about.html`, `help.html`, `support.html`, `faq.html`, `terms.html`, `privacy.html` — standalone bilingual information pages
- `pages.css` — shared responsive design for standalone pages
- `login.html` — standalone bilingual Supabase member login
- `reset-password.html` — Supabase password recovery destination
- `about.html`, `help.html`, `support.html`, `faq.html`, `terms.html`, `privacy.html` — standalone bilingual information pages
- `pages.css` — shared responsive design for standalone pages
- `login.html` — standalone bilingual Supabase member login
- `reset-password.html` — Supabase password recovery destination
- `about.html`, `help.html`, `support.html`, `faq.html`, `terms.html`, `privacy.html` — standalone bilingual information pages
- `pages.css` — shared responsive design for standalone pages
- `login.html` — standalone bilingual Supabase member login
- `reset-password.html` — Supabase password recovery destination
- `about.html`, `help.html`, `support.html`, `faq.html`, `terms.html`, `privacy.html` — standalone bilingual information pages
- `pages.css` — shared responsive design for standalone pages
- `login.html` — standalone bilingual Supabase member login
- `reset-password.html` — Supabase password recovery destination
- `about.html`, `help.html`, `support.html`, `faq.html`, `terms.html`, `privacy.html` — standalone bilingual information pages
- `pages.css` — shared responsive design for standalone pages
- `login.html` — standalone bilingual Supabase member login
- `reset-password.html` — Supabase password recovery destination
- `about.html`, `help.html`, `support.html`, `faq.html`, `terms.html`, `privacy.html` — standalone bilingual information pages
- `pages.css` — shared responsive design for standalone pages
- `login.html` — standalone bilingual Supabase member login
- `reset-password.html` — Supabase password recovery destination
- `about.html`, `help.html`, `support.html`, `faq.html`, `terms.html`, `privacy.html` — standalone bilingual information pages
- `pages.css` — shared responsive design for standalone pages
- `member.html` — protected member area
- `founder.html` — Founder-only application review and announcement dashboard
- `config.js` — add Supabase URL and public anon/publishable key
- `supabase_schema.sql` — database tables and access policies
- `assets/otf-logo.jpg` — supplied official OTF emblem

## 1. Create Supabase project
1. Create a project at https://supabase.com.
2. Open Project Settings → API (or Data API) and copy the Project URL and anon/publishable key.
3. Edit `config.js` and replace the two placeholders. Use only the anon/publishable key in browser code. NEVER put the `service_role` key in `config.js`, HTML, JavaScript or a public repository.

## 2. Create database
1. In Supabase, open SQL Editor.
2. Paste and run all of `supabase_schema.sql`.
3. In Authentication → Providers, enable Email. For production, disable public account sign-ups after creating the Founder account, and configure your SMTP/email provider.
4. Create your first Founder account from Supabase Authentication → Users (or temporarily enable sign-up, create your account, then immediately disable public sign-ups). The login dialog's “First time here?” guide points to this process; it does not expose an unsafe public Founder registration endpoint.
5. Copy the Founder user's UUID from Authentication → Users.
6. Run this SQL separately, replacing the UUID:
   `insert into public.otf_admins(user_id) values ('YOUR-FOUNDER-UUID');`
7. The Founder signs in on the website and opens `founder.html`. Only users explicitly listed in `otf_admins` can use the Founder dashboard. This one-time bootstrap is deliberate: a public website must not let a random visitor claim the only Founder/Super Admin role.

## 3. Member accounts
For each existing clan member, create an account in Supabase Authentication → Users (invite by email or create a temporary password and ask them to change it). Then insert a matching member profile from SQL Editor:
`insert into public.otf_members(user_id, display_name, pubg_username, pubg_uid) values ('AUTH-USER-UUID','Player Name','OTF〆PLAYER','PLAYER-UID');`
Do not share one password among members. A new applicant should only receive an account after the Founder has approved the application and independently created/invited their account. The starter dashboard records approval status; it does not automatically provision accounts.

## 4. Hosting
Upload the folder contents to a GitHub repository and import it into Vercel. Framework preset: **Other**. Build command: leave empty. Output directory: `.` (project root). No Node.js/Vite build is required. You can also test by opening `index.html` locally, but Supabase authentication and database calls need internet and a configured project.

## 5. Email alerts for new applications
The application form stores submissions in Supabase. To send email alerts to `victorisack84@gmail.com`, configure a Supabase Database Webhook on `public.recruitment_applications` for INSERT and connect it to a secure server-side email function/provider (for example Resend). Store the email provider API key as a server-side secret only, never in this website. The notification should contain a generic “new OTF recruitment application received” message and a link to your Founder dashboard, not the applicant's private details. Email delivery is not active until this server-side webhook is configured and tested.

## Security and privacy notes
- Browser code contains only the public Supabase key; RLS policies enforce access.
- Applicants can submit a new application but cannot read, list, edit or delete applications.
- Only the user UUID in `otf_admins` can read/manage applications and announcements.
- Members can read published announcements. They cannot access applicant records or Founder controls.
- Use HTTPS (Vercel provides it), a strong unique Founder password and MFA where available.
- Collect only information you need, explain how long applications are retained, and delete rejected/old applications when no longer needed.
- This starter does not yet include image upload, automated account provisioning, player profile editing UI, match stats or tournament management. Those can be added after the live backend is configured.

## Troubleshooting
- “Supabase setup required” means `config.js` still has placeholders or the CDN could not load.
- If the Founder dashboard says access denied, verify the signed-in user's UUID exists in `public.otf_admins`.
- If the form cannot submit, verify the SQL was run and RLS policies exist.
- Do not paste or send your Supabase service-role key in chat or publish it on GitHub.


## Standalone pages and language
The footer links open dedicated HTML pages rather than in-page popups. Each information page contains an English and Kiswahili version, and the language selection is stored in browser localStorage so navigation keeps the selected language. The standalone login checks `otf_admins` first and redirects an authorised Founder to `founder.html`; otherwise it checks `otf_members` and redirects an authorised member to `member.html`. Public users cannot register as Founder or Super Admin. Add `https://YOUR-DOMAIN/reset-password.html` to Supabase Authentication → URL Configuration → Redirect URLs.


## Standalone pages and language
The footer links open dedicated HTML pages rather than in-page popups. Each information page contains an English and Kiswahili version, and the language selection is stored in browser localStorage so navigation keeps the selected language. The standalone login checks `otf_admins` first and redirects an authorised Founder to `founder.html`; otherwise it checks `otf_members` and redirects an authorised member to `member.html`. Public users cannot register as Founder or Super Admin. Add `https://YOUR-DOMAIN/reset-password.html` to Supabase Authentication → URL Configuration → Redirect URLs.


## Standalone pages and language
The footer links open dedicated HTML pages rather than in-page popups. Each information page contains an English and Kiswahili version, and the language selection is stored in browser localStorage so navigation keeps the selected language. The standalone login checks `otf_admins` first and redirects an authorised Founder to `founder.html`; otherwise it checks `otf_members` and redirects an authorised member to `member.html`. Public users cannot register as Founder or Super Admin. Add `https://YOUR-DOMAIN/reset-password.html` to Supabase Authentication → URL Configuration → Redirect URLs.


## Standalone pages and language
The footer links open dedicated HTML pages rather than in-page popups. Each information page contains an English and Kiswahili version, and the language selection is stored in browser localStorage so navigation keeps the selected language. The standalone login checks `otf_admins` first and redirects an authorised Founder to `founder.html`; otherwise it checks `otf_members` and redirects an authorised member to `member.html`. Public users cannot register as Founder or Super Admin. Add `https://YOUR-DOMAIN/reset-password.html` to Supabase Authentication → URL Configuration → Redirect URLs.


## Standalone pages and language
The footer links open dedicated HTML pages rather than in-page popups. Each information page contains an English and Kiswahili version, and the language selection is stored in browser localStorage so navigation keeps the selected language. The standalone login checks `otf_admins` first and redirects an authorised Founder to `founder.html`; otherwise it checks `otf_members` and redirects an authorised member to `member.html`. Public users cannot register as Founder or Super Admin. Add `https://YOUR-DOMAIN/reset-password.html` to Supabase Authentication → URL Configuration → Redirect URLs.


## Standalone pages and language
The footer links open dedicated HTML pages rather than in-page popups. Each information page contains an English and Kiswahili version, and the language selection is stored in browser localStorage so navigation keeps the selected language. The standalone login checks `otf_admins` first and redirects an authorised Founder to `founder.html`; otherwise it checks `otf_members` and redirects an authorised member to `member.html`. Public users cannot register as Founder or Super Admin. Add `https://YOUR-DOMAIN/reset-password.html` to Supabase Authentication → URL Configuration → Redirect URLs.


## Standalone pages and language
The footer links open dedicated HTML pages rather than in-page popups. Each information page contains an English and Kiswahili version, and the language selection is stored in browser localStorage so navigation keeps the selected language. The standalone login checks `otf_admins` first and redirects an authorised Founder to `founder.html`; otherwise it checks `otf_members` and redirects an authorised member to `member.html`. Public users cannot register as Founder or Super Admin. Add `https://YOUR-DOMAIN/reset-password.html` to Supabase Authentication → URL Configuration → Redirect URLs.
