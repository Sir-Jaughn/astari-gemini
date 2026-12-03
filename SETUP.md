# Astari Gemini — password recovery update v0.35.8

## 1. GitHub Pages

Run `npm ci` and `npm run build`. Deploy the complete built site: `index.html`, `game.html`, `portal.js`, `game.js`, `portal.css`, `config.js`, `logo.svg`, `atlas/index.html`, `atlas/app.js`, `atlas/atlas.css`, `atlas/immersive.css`, and the entire `assets/` directory. Keep `.nojekyll`. The application now uses bundled React modules and shared chunks, so uploading only `portal.js` is insufficient. No database changes are required. See README.md for development and verification commands.

Repository: https://github.com/Sir-Jaughn/astari-gemini/upload/main

## 2. Supabase recovery redirect

Open https://supabase.com/dashboard/project/vhejcbmkpkfuclaemhmt/auth/url-configuration

Set Site URL to `https://Sir-Jaughn.github.io/astari-gemini/`.

Add these exact Redirect URLs, keeping other intended existing entries:

- `https://Sir-Jaughn.github.io/astari-gemini/`
- `https://Sir-Jaughn.github.io/astari-gemini/?recovery=1`

Save changes.

After renaming the GitHub account, request a fresh reset email from the new site. Previously sent links retain their old redirect address and cannot be repaired. Expired or already-used links also require a fresh email.

## Account directory

The additive database update is in `supabase/admin-accounts.sql`. The hosted project has this update installed. The app uses `astari_admin_accounts()` to show email, confirmation and sign-in dates, role, characters and mission counts to authenticated campaign administrators only.

Database operators can query `select * from astari_private.account_directory;` in the Supabase SQL Editor. This private view is not readable by ordinary app accounts. Password hashes and recovery/session tokens are not included. Supabase Authentication > Users provides account recovery tools; existing passwords cannot be displayed.

## Admin account management

The new **Admin → Manage account** panel lets administrators save a user's display name and sign-in email, set a replacement password directly, download account details as JSON, and permanently delete ordinary accounts. Passwords are never read back or included in downloads. Character backups remain available through **Open characters → Workspace → Download save**. Deletion removes the Auth account, campaign membership, character saves and mission acceptances; the existing live foreign keys were checked for `ON DELETE CASCADE`. The mission board is retained.

The browser changes are built in `portal.js` and `assets/workspace.css`. Publish them with the usual site deployment. Backend source is in `supabase/functions/admin-accounts/`; **production deployment is pending explicit approval**. Until that function is deployed, the new controls cannot save account changes.

Deploy the `admin-accounts` Supabase Edge Function from the checked-in `index.ts` and `handler.ts`. It uses Supabase's built-in `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` environment variables; never copy that service credential into the website. Gateway JWT verification is disabled for this function because the handler verifies every POST bearer token itself using `auth.getUser(token)` and checks the caller's current `app_metadata.astari_admin`. Missing/invalid/anonymous sessions and nonadmins are rejected before target account access. This supports current signing keys while permitting browser CORS preflights. Do not remove those in-handler authentication checks.

The server accepts only allowlisted fields. It protects all administrator accounts from deletion and other administrators from edits. Deletion requires the account's exact current email (or ID for accounts without an email). Email changes take effect immediately through the Auth Admin API. A membership sync failure after an Auth update is reported explicitly so saving can be retried. No database migration is required. Existing frontend status controls and character editing are retained.

Verification: `npm test` includes server-handler authorization, validation, metadata preservation, partial failures and deletion protection. `npx playwright test tests/browser/admin-accounts.spec.ts tests/browser/account-recovery.spec.ts` covers the UI with mocked account data, including mobile deletion confirmation and password recovery. No real account passwords or records were changed by these tests. After deployment, verify an unauthenticated POST returns 401, a signed-in ordinary account receives 403, and test authorized edits only against a designated test account.

## 3. Supabase branded email

Open https://supabase.com/dashboard/project/vhejcbmkpkfuclaemhmt/auth/templates

Select Reset Password. Set the subject to `Astari Gemini | Reset your password`. Open `recovery-email.html` in a text editor, copy all markup, paste it in the message body and save. Keep the `{{ .ConfirmationURL }}` placeholder intact. Do not paste it as rendered text.

## 4. Email delivery

Supabase's built-in SMTP only delivers to members of the Supabase project team. For ordinary campaign players, configure a custom SMTP provider in Authentication > SMTP Settings: https://supabase.com/dashboard/project/vhejcbmkpkfuclaemhmt/auth/smtp.

Use the provider's verified sender address, SMTP host, port, username and credential. Keep SMTP credentials in Supabase only. Never place them in GitHub, config.js or the website source. Disable link tracking for authentication emails if your provider offers it.

## 5. Test

After GitHub Pages finishes deploying, visit https://Sir-Jaughn.github.io/astari-gemini/ and refresh. Select Reset password, enter your registered email, and select Send recovery email. Open the newest email's reset button, choose and confirm a new password, then sign in. Check spam if necessary. Test a regular player account after custom SMTP is configured. Do not reuse a recovery link or share it.

The frontend does not modify campaign roles or character data during password recovery.
