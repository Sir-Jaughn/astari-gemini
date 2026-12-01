# Astari Gemini — React and TypeScript

The portal, game and Galaxy Atlas now render from React components. The three HTML files are small entry documents; edit the source in `source/` and rebuild instead of editing generated browser bundles.

## Develop

Requires Node.js 20 or newer.

```powershell
npm ci
npm run dev
```

Open http://127.0.0.1:5500/ for the portal, http://127.0.0.1:5500/game.html for the game, or http://127.0.0.1:5500/atlas/ for the atlas. The dev command rebuilds React/TypeScript and extracted styles as you edit. Refresh the browser to see changes. Press Ctrl+C to stop.

To preview the committed browser bundles without installing dependencies, run `node dev-server.cjs`.

## Source map

| Location | Purpose |
| --- | --- |
| `source/portal.tsx` | Account forms, workspace and admin React UI |
| `source/types.ts` | Portal state and data interfaces |
| `source/portal-core.js` | Existing account, recovery, approval and cloud-save controller |
| `source/game/components/` | Rulebook, dice, characters, shop, wallet, contracts and other game views |
| `source/game/catalogue.js` | Original rulebook and equipment catalogue |
| `source/game/runtime.js` | Existing game rules, character logic and dynamic renderers |
| `source/game/game.css` | Extracted game styles |
| `source/atlas/components/` | Atlas layout, controls, chart host and dossier host |
| `source/atlas/catalogue.js` | Galaxy catalogue and original sealed sector data |
| `source/atlas/runtime.js` | Existing interactive SVG/canvas map renderer |
| `source/atlas/dock.js` | Dossier docking and drag behavior |
| `source/atlas/antari.js` | Centered Atos hub, homeworlds, and detached Abode placement after sector unlock |
| `source/atlas/space-view.ts` | Lazy-loaded Three.js renderer, orbit camera, stars and planetary surfaces |
| `source/atlas/immersive.css`, `source/atlas/chrome.js` | Full-viewport atlas, floating navigation/dossier panels and mobile drawers |
| `source/shared/theme.css`, `source/shared/transitions.ts` | Shared sci-fi styling, startup indicators and atomic page transitions |
| `source/shared/` | React/controller mount bridge and accessible view animations |
| `assets/images/` | 378 extracted, content-addressed image assets |
| `portal.css`, `atlas/atlas.css` | Portal and atlas themes |
| `config.js` | Existing public backend configuration |

React owns each page's initial component layout. The game and atlas controllers initialize after React commits that layout and continue to own their dynamically generated descendants. Those controllers remain JavaScript, with the existing rules, saves, iframe integration and map algorithms retained. They have not all been rewritten as state-driven React components or fully typed TypeScript. Avoid rerendering controller-owned sections with React until their event/state logic is migrated together.

Page changes capture outgoing and incoming views with the browser View Transition API, with entry animations as a fallback and reduced-motion support. Startup, embedded workspace, and 3D-loading indicators follow actual initialization and asset loading. Form busy indicators and admin skeletons follow controller state. React is bundled locally and shared between the three entry points. Embedded images are separate files so browsers can cache and reuse them. No rendering-speed benchmark has been performed.

The atlas fills the viewport behind floating glass panels. Chart controls and search live in the left navigation console; the system dossier lives on the right. Either panel can be collapsed, and docking swaps the sides. On mobile, **Navigation** and **System dossier** open one panel at a time. Entering the atlas from the signed-in workspace hides the surrounding account bars; **Return to rulebook** restores them. Account state and saves remain active throughout.

The atlas includes an optional **3D view**. Select it in the navigation console, drag to orbit, right-drag to pan, and scroll to zoom. Select a named star to enter its system and select a planet to read its dossier. **Reset camera** restores framing; **2D chart** returns to the original map. Positions, surface textures, sizes and orbital motion are schematic. Three.js loads only on demand, planet motion follows the existing pause/reduced-motion settings, and devices without WebGL retain the 2D chart. The Antari access code is still required before its systems appear in either view. Atos connects to all six main Antari systems; Abode Sector is separated and has no jump lanes to the cluster.

## Verify

```powershell
npm run build
npm test
npx playwright install chromium
npm run test:browser
```

The build runs strict TypeScript checks for the TypeScript source, then bundles all three pages using esbuild. Existing JavaScript controllers are retained under `allowJs` with JavaScript type checking disabled. Controller tests cover map behavior and mocked account/recovery flows. Browser tests cover portal views, game navigation, dice, character persistence, atlas search/orbits/zoom/docking, and mobile use with reduced motion. Browser tests do not authenticate against or modify the live campaign backend.

Run `npm run format` to format the React and TypeScript source.

## Deploy to GitHub Pages

Run `npm ci`, `npm run build`, and the verification commands above. Publish these together at the existing repository root:

- `index.html`, `game.html`, `portal.js`, `game.js`, `portal.css`, `config.js`, `logo.svg`, and `.nojekyll`
- `atlas/index.html`, `atlas/app.js`, `atlas/atlas.css`, and `atlas/immersive.css`
- The complete `assets/` directory, including shared JavaScript chunks, styles and images

All browser paths are relative, including shared chunks, so the existing GitHub Pages repository subpath remains supported. Existing `/game.html` and `/atlas/` links remain valid. Build output is committed alongside source for the existing static hosting workflow. `npm run preview` serves the built site locally.

No database or authentication changes are part of this migration. Keep existing backend configuration and redirect settings. Recovery email templates remain HTML because email clients do not run React or JavaScript. Keep secret keys, passwords and SMTP credentials out of this public repository.
