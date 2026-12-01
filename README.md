# Astari Gemini — Portal v0.35.9

An editable, GitHub Pages-ready React portal with the existing D100 game interface and redesigned Galaxy Atlas. This is a website/interface update; the existing game rules, galaxy data, user roles, missions, password recovery, and Supabase database schema are retained.

## Open in Visual Studio Code (Windows)

1. Extract this ZIP. Open the **Astari-Gemini-v0.35.9-VSCode** folder in VS Code using **File > Open Folder**.
2. Install Node.js LTS if it is not already installed. Open **Terminal > New Terminal**.
3. Run:

   ```powershell
   npm run dev
   ```

   No dependency installation is necessary to preview the included built website. Open http://127.0.0.1:5500/ in your browser.
   Open http://127.0.0.1:5500/atlas/ for a direct atlas-only preview, without signing in.
   Press **Ctrl+C** in the terminal to stop the server.

4. To edit the React source and rebuild the portal, run the following in the project folder:

   ```powershell
   npm install
   npm run build
   npm test
   ```

   The build writes the deployment-ready `portal.js`. Rebuild after changing React source. Refresh the local preview to see changes. The dev server listens on your own machine only.

### Where to edit

| File or folder | Purpose |
|---|---|
| `source/portal.jsx` | React sign-in, registration, user and admin UI |
| `source/portal-core.js` | Supabase connection, account approval, recovery, save and mission logic |
| `portal.css` | Account, portal and Admin styling |
| `atlas/index.html` | Atlas layout, search, controls and dossier structure |
| `atlas/atlas.css` | Atlas visual theme and responsive layout |
| `atlas/atlas.js` | Map display and interaction |
| `atlas/data.js` | Original galaxy catalogue, images and sealed sectors; avoid manual edits to large embedded asset data |
| `atlas/dock.js` | Dossier position and drag-to-dock |
| `game.html` | Existing game rules, character sheets, shop, compendium and contracts |
| `config.js` | Supabase URL and public publishable key only |

The React source is included alongside the prebuilt browser files. No framework migration of the game rulebook was undertaken. Do not place secret keys, passwords or SMTP credentials in the public repository.

## Publish to your existing GitHub Pages site

Repository: https://github.com/obergonjanchristopher-collab/astari-gemini

Preferred Git workflow in VS Code:

1. Open the VS Code Source Control view, select **Clone Repository**, and use:
   `https://github.com/obergonjanchristopher-collab/astari-gemini.git`
2. Open the cloned folder. Copy the **contents** of this extracted project into it. Do not replace the clone's existing `.git` folder. Do not copy `node_modules`.
3. Review changes in Source Control. Commit with a message such as `v0.35.9: Account terminology and atlas redesign`. Push / Sync Changes to main.
4. GitHub Pages will rebuild the existing site. Check the GitHub Actions tab and then refresh:
   https://obergonjanchristopher-collab.github.io/astari-gemini/

Alternatively, upload the contents of this folder (not the ZIP itself) to the existing repository root using the GitHub web Upload files screen. **At minimum upload these together**:

- `index.html`
- `portal.js`
- `game.html`
- the complete `atlas/` folder (all five files)

The other files are already present in the live v0.35.8 repository. The source files and development tools are optional for GitHub Pages, but useful for Visual Studio Code. Existing `.nojekyll` should remain in the root.

## Supabase

No database changes are needed. Do not rerun the SQL reference file on your existing project.
The website still uses your existing Supabase project and public key. The account role label is now **User** for regular accounts and **Admin** for administrators, but the underlying role and data-access rules are unchanged.

For local sign-up or password recovery testing, add the local address and its recovery callback to the Supabase allowed Redirect URLs only if needed. Keep the production Site URL and existing production redirect URLs. The regular local sign-in can connect to your live project, so use caution when saving or editing real campaign data.
The previous branded recovery email template remains in `supabase/recovery-email.html`.

## Verification

`npm test` runs mocked controller and map tests without touching the live database. The tests validate public systems, chart fit, zoom, map symbol switching, search, orbital display, filters, galaxies, catalogue, location messages, role labels, approval and reset behavior. The local browser executable was missing during preparation, so final visual browser testing and live deployment verification are not yet complete.
