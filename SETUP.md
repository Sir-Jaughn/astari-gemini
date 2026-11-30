# Astari Gemini — password recovery update v0.35.8

## 1. GitHub Pages

Upload only `index.html` and `portal.js` from the `upload-to-github` folder to the root of the existing `main` branch. Replace existing files and commit. Do not replace `game.html`, `config.js`, the React scripts or the database setup. No database changes are required.

Repository: https://github.com/obergonjanchristopher-collab/astari-gemini/upload/main

## 2. Supabase recovery redirect

Open https://supabase.com/dashboard/project/vhejcbmkpkfuclaemhmt/auth/url-configuration

Set Site URL to `https://obergonjanchristopher-collab.github.io/astari-gemini/`.

Add these exact Redirect URLs, keeping other intended existing entries:

- `https://obergonjanchristopher-collab.github.io/astari-gemini/`
- `https://obergonjanchristopher-collab.github.io/astari-gemini/?recovery=1`

Save changes.

## 3. Supabase branded email

Open https://supabase.com/dashboard/project/vhejcbmkpkfuclaemhmt/auth/templates

Select Reset Password. Set the subject to `Astari Gemini | Reset your password`. Open `recovery-email.html` in a text editor, copy all markup, paste it in the message body and save. Keep the `{{ .ConfirmationURL }}` placeholder intact. Do not paste it as rendered text.

## 4. Email delivery

Supabase's built-in SMTP only delivers to members of the Supabase project team. For ordinary campaign players, configure a custom SMTP provider in Authentication > SMTP Settings: https://supabase.com/dashboard/project/vhejcbmkpkfuclaemhmt/auth/smtp.

Use the provider's verified sender address, SMTP host, port, username and credential. Keep SMTP credentials in Supabase only. Never place them in GitHub, config.js or the website source. Disable link tracking for authentication emails if your provider offers it.

## 5. Test

After GitHub Pages finishes deploying, visit https://obergonjanchristopher-collab.github.io/astari-gemini/ and refresh. Select Reset password, enter your registered email, and select Send recovery email. Open the newest email's reset button, choose and confirm a new password, then sign in. Check spam if necessary. Test a regular player account after custom SMTP is configured. Do not reuse a recovery link or share it.

The frontend does not modify campaign roles or character data during password recovery.
