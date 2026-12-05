# Astari Gemini — React and TypeScript

Current release: **v0.36.0** — redesigned campaign workspace and immersive Galaxy Atlas.

**Appearance studio** is available from each character's **Appearance** navigation button, **Customize appearance** on the central avatar, and the character creator. It includes ten body forms and ten AI forms, each with procedural SVG geometry rather than shared placeholder images. Body structure, face, hair, skin, eyes, mechanical limbs, markings, outfit colors, emission, transparency, digital patterns, accessories, particles and idle motion can be customized where applicable. Body previews support front, profile and back views; free-form AI previews support rotating the projection. Zoom and reset controls affect only the preview camera.

Appearance edits are staged until **Save appearance** or **Apply changes**. In a creator, they remain part of the draft until final character creation. Named presets can be saved, loaded, renamed, duplicated and deleted per character, with a maximum of 30. The appearance and preset collection travel through the existing save/backup and campaign synchronization paths. Cancel discards unsaved changes. Existing signature colors, portrait frames and uploaded portraits remain supported; generated avatars appear in the roster and player HUD when applicable.

The appearance model is cosmetic: forms grant no attributes, bonuses, races or restrictions. Hiding equipped items or mapped augmentations changes only their rendering. Armor, readied weapons, mapped body augmentations and learned AI programs feed the visual overlays from their existing records. Left/right arm and leg mappings are supported alongside legacy Head/Torso/Arms/Legs locations. Unrecognized or malformed appearance data falls back to a valid form and bounded settings.

Form definitions and schema validation live in `source/game/appearance-data.js`; reusable SVG assets in `appearance-visual.js`; the staged studio and preset editor in `appearance-editor.js`. New forms can extend the registry and renderer without changing mechanics or persistence. `source/shared/appearance.css` supplies the responsive studio, motion preferences and avatar styles. Unit tests verify all 20 geometries, import sanitization, render stability and visibility behavior; `tests/browser/appearance-studio.spec.ts` exercises creators, presets, saved appearances, mechanical invariance, mobile layouts and the campaign save payload.

Operator, AI and Overseer profiles now open into data-driven command dashboards with body/core schematics, attribute radar charts, resource meters, active effects, trained skill shortcuts and learned power actions. Named workspaces organize loadout, operations, skills, progression, identity and notes; **All information** exposes the complete sheet. Overview controls expand for direct resource and attribute edits. UI workspace choices persist for the browser session.

**New Operator**, **New AI** and **New Overseer** open a staged creator with a live entity preview, class-derived resource calculations, starting attribute validation, skill and power choices, catalogue equipment comparisons and an explicit final review. Canceling leaves saved profiles untouched. Overseers retain an underlying Operator or AI schema. Issued weapons and armor transfer to inventory and their ready/equipped records. Inventory armor uses the existing grade calculation; effective Armor remains the higher of base and worn ratings. Unequipping preserves inventory, and body location assignments annotate owned augmentations without inventing passive mechanical bonuses.

Ships have a capacity/condition dashboard, clickable blueprint sections, and separate components, crew operations, reserve/refit and commissioning workspaces. **New design** stages a complete ship in memory and saves only after review. The selected vessel is restored after reload. Hull, power, module blocks, fitting condition and crew orders use the existing ship model. Fuel and universal shield pools are not tracked by that model; applicable equipment retains its catalogue-specific effects and instructions.

The presentation and creation boundaries are in `source/game/command-dashboard.js` and `source/game/character-creator.js`; `source/shared/command.css` provides responsive layouts, role colors and reduced-motion support. The retained controller remains responsible for mechanics, transactions, permissions and campaign save synchronization. Existing version-1 exports remain readable; optional `loadout` and `augmentationSites` fields preserve the new equipment presentation. `tests/browser/entity-command.spec.ts` covers all four entity flows, legacy records, live updates, cancellation, mobile layouts and the campaign bridge.

Portable recovery now includes **Trauma-30 Auto-injector**, **Rescue-30 Handheld Med-device**, **Phoenix-100 Nanite Injector** and **Regen-100 Field Cartridge**. These heal up to 30 or 100 Vitality on a conscious Operator without stationary equipment, capped at maximum HP. AI cores have matching 30/100 Integrity repair supplies. Each inventory unit is one single-use dose or preloaded treatment, consumed only on a valid use.

**Aegis-30 Buffer Cell** grants 30 temporary HP and loses 5 at the end of each own turn. **Bastion-100 Buffer Cell** grants 100 and loses 20. Temporary HP is separate from Vitality/Integrity, does not stack, and absorbs final damage after Armor first. The sheet's **Damage & temporary protection** console applies absorption and overflow; health-track minus buttons also use the buffer. Direct edits to health fields set the resource value for bookkeeping. Mission **Next turn** decays only the outgoing character's effects; outside combat, **Advance own turn** advances both the buffer and any active stim. Encounter end clears participant buffers. Buffers persist through save/reload and JSON exports. Failed or conflicting uses do not spend a dose.

Operator, AI and Overseer sheets now have distinct status consoles with health, temporary protection, role resources and quick actions. The compendium adds a codex header, category accents, medicine/ability/program shortcuts and portable-healing or buffer stat panels. `tests/temporary-health.test.mjs` and `tests/browser/portable-recovery.spec.ts` cover healing caps, absorption/overflow, persistence, decay, encounter cleanup and the new screens.

The rules and equipment update adds 20 playable stims (28 total), six working single-use treatment dressings and clearer medical support roles. The Focus Recovery Pack now restores 2 Vitality and 3 Focus. New stims trade bonus strength for duration; only one can be active, attributes remain capped at 100, and they grant no extra actions or maximum HP. Dressing prices and recovery values are authored in `source/game/field-supplies.js`. Existing inventory names continue to resolve to the updated items. Reusable rescue, diagnostic, air-supply and treatment-support equipment does not become an instant healing consumable.

The dashboard includes role walkthroughs and a glossary. Shop, compendium, character abilities, AI programs, path features, skill references, inventory previews and shipyard components now separate effects from requirements and usage steps. `source/game/rules-guide.js` derives those explanations from the current catalogue. Personal field supplies apply their listed effects automatically; most other effects still require resolving checks and recording damage, conditions or scene limits. The Void now uses orbiting warm plasma filaments, blue-white hot spots, a moving upper lens arc and a lower default camera angle inspired by the supplied black-hole reference. It is a schematic visual effect.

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
| `source/game/chrome.ts`, `source/game/components/Header.tsx` | Grouped application rail, mobile drawer and page breadcrumbs |
| `source/shared/workspace.css` | Modern campaign workspace styling and compact account/workspace menus |
| `source/atlas/components/` | Atlas layout, controls, chart host and dossier host |
| `source/atlas/catalogue.js` | Galaxy catalogue and original sealed sector data |
| `source/atlas/runtime.js` | Existing interactive SVG/canvas map renderer |
| `source/atlas/dock.js` | Dossier docking and drag behavior |
| `source/atlas/antari.js` | Centered Atos hub, homeworlds, and detached Abode placement after sector unlock |
| `source/atlas/space-view.ts` | Lazy-loaded Three.js renderer, orbit camera, stars and planetary surfaces |
| `source/atlas/galaxy-environment.ts` | Dense spiral star clouds, distant stars and charted nebula layers |
| `source/atlas/immersive.css`, `source/atlas/chrome.js` | Full-viewport atlas, floating navigation/dossier panels and mobile drawers |
| `source/shared/theme.css`, `source/shared/transitions.ts` | Shared sci-fi styling, startup indicators and atomic page transitions |
| `source/shared/` | React/controller mount bridge and accessible view animations |
| `assets/images/` | 378 extracted, content-addressed image assets |
| `portal.css`, `atlas/atlas.css` | Portal and atlas themes |
| `config.js` | Existing public backend configuration |

React owns each page's initial component layout. The game and atlas controllers initialize after React commits that layout and continue to own their dynamically generated descendants. Those controllers remain JavaScript, with the existing rules, saves, iframe integration and map algorithms retained. They have not all been rewritten as state-driven React components or fully typed TypeScript. Avoid rerendering controller-owned sections with React until their event/state logic is migrated together.

Campaign pages fade the content while keeping the navigation rail stable. Portal and atlas view changes use the browser View Transition API, with entry animations as a fallback and reduced-motion support. Startup, embedded workspace, and 3D-loading indicators follow actual initialization and asset loading. Form busy indicators and admin skeletons follow controller state. React is bundled locally and shared between the three entry points. Embedded images are separate files so browsers can cache and reuse them. No rendering-speed benchmark has been performed.

The campaign UI uses a grouped navigation rail, a compact account bar, and consistent page headings. Workspace imports, backups and account actions live in the header menus instead of stacked banners. The rail becomes a drawer on mobile. Character names can be edited directly in the profile header; the rulebook, dice, finances, equipment, compendium, contracts and shipyard share the same surface, spacing and typography system. Existing rules, save payloads and account permissions are preserved.

The Osiris HUD layer in `source/shared/hud.css` adds cyan panel edges, subtle grids and an original SVG orbital schematic. The rulebook uses a narrow persistent index on desktop and a collapsible single-column index on mobile. Shop cards have independent heights, short previews and expandable specifications; full effects and usage instructions remain available. Music settings open inside the viewport in both the portal and standalone game. `tests/browser/hud-layout.spec.ts` covers these layout and interaction regressions.

The atlas fills the viewport behind floating glass panels. Chart controls and search live in the left navigation console; the system dossier lives on the right. Either panel can be collapsed, and docking swaps the sides. On mobile, **Navigation** and **System dossier** open one panel at a time. Entering the atlas from the signed-in workspace hides the surrounding account bars; **Return to rulebook** restores them. Account state and saves remain active throughout. A shared bottom command dock keeps camera controls separate from the panel buttons on narrow and short screens. The transparent **Back** button returns from an orbital chart to its sector, then back to the rulebook.

The atlas includes an optional **3D view**. Select it in the navigation console, drag to orbit, right-drag to pan, and scroll to zoom. Select a named star to enter its system and select a planet to read its dossier. **Reset camera** restores framing; **2D chart** returns to the original map. Positions, surface textures, sizes and orbital motion are schematic. Three.js loads only on demand, orbits play continuously while the atlas is visible (including with reduced UI motion enabled), and devices without WebGL retain the 2D chart. The Antari access code is still required before its systems appear in either view. Atos connects to all six main Antari systems; Abode Sector is separated and has no jump lanes to the cluster.

## Verify

The spatial atlas now gives systems stable elevations above and below the galactic plane, brighter cyan/violet nebulae, catalogue-specific planetary surfaces, fractured crusts, gas-giant bands, named moons, orbital ports and recorded asteroid belts. After the existing Vodyani gate is unlocked, the Void offers both a 2D animated singularity chart and a 3D black hole with a flowing accretion disc, debris and eleven broken worlds. Decorative black-hole animation respects reduced motion and stops when the atlas is hidden.

In the 3D Void, the singularity bends the rendered starfield and nebulae, draws glowing particles and tidal trails inward, and ripples a curved spacetime grid. Broken worlds drift and stretch slowly around it. The lens follows camera orbit, pan, zoom and panel offsets; it is created only for the Void and released when returning to the galaxy. Reduced motion freezes these effects while preserving camera controls.

The singularity now drifts with its lens, while its accretion disc and three photon rings precess through the tidal field. The 2D Void chart adds drifting motion and pulsing reality ripples. Unlocked Antari systems form a regular, coplanar hexagon in both charts, with Atos at its center and Abode detached beyond the formation. The 3D realm has layered cyan/violet dimensional veils, slowly turning seals and floating motes, including in individual Antari orbital charts; the 2D sector has a matching mist and turning seals. Decorative motion respects reduced-motion settings. `tests/browser/dimensional-scenery.spec.ts` verifies both animated 3D scenes with synthetic unlocked snapshots without using real access codes.

Open **Customize character** beside a character portrait to choose an accent and hexagonal, circular or square frame. Portrait uploads, removal and styles use the existing character save flow. Artwork is included in JSON backups only when **Include artwork in JSON** is checked. **Account menu → Customize profile** adds a cropped profile picture and signature color; account appearance is stored per user in this browser and does not sync across devices. Other campaign pages use colored destination headings, orbital decoration and richer panel backgrounds.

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

Publish `assets/atlas-3d.json` together with the generated bundles. It points to the current 3D entry so an older Atlas page can recover from a missing or failed module download. Builds retain previous hashed chunks for cached pages and open tabs; do not remove those chunks during deployment. **Retry 3D** fetches the current manifest and uses a fresh module URL to avoid the browser caching an earlier failed import.

No database or authentication changes are part of this migration. Keep existing backend configuration and redirect settings. Recovery email templates remain HTML because email clients do not run React or JavaScript. Keep secret keys, passwords and SMTP credentials out of this public repository.

Admin account management now has a separate server component: see **Admin account management** in SETUP.md. The prepared `admin-accounts` Edge Function supports saved name/email edits, direct password replacement and confirmed account deletion. Production function deployment is pending approval; the browser alone cannot perform these actions. Account details can be downloaded without passwords or tokens. No additional schema migration is required.

### Campaign interface and audio

The campaign portal and game use `source/shared/console.css`, copied to `assets/console.css` during the build. The Galaxy loads its own styles and is excluded from this interface theme.

The Music menu plays `assets/audio/nebula.mp3` on request. It starts off, supports volume and looping, and remembers those settings without autoplaying after a reload. The portal owns playback when the game is embedded, so changing tools does not restart the track or create overlapping players.

`source/game/field-supplies.js` defines portable treatments, including the Regen-50 Trauma Injector (50 HP, 425 Cr). `source/game/item-descriptions.js` refreshes catalogue instructions before inventory, shop and compendium records are created, preserving the original effects and numeric rules.
Campaign search (`/` or `Ctrl`/`Cmd` + `K`) covers rulebook chapters and catalogue records; selecting a record opens its filtered compendium entry. The shop supports name and price sorting with clear-filter recovery from empty results. Mobile navigation contains keyboard focus and restores it to the selected view. Long pages provide Back to top controls, and the portal includes a keyboard skip link.

Music supports mute, seeking and retry after a failed download. The preview server serves MP3 byte ranges so seeking behaves like production static hosting.

### Holographic diagnostic visualizations

The body equipment workspace uses original code-drawn SVG schematics for the central anatomy, AI core and component cards. Run `node scripts/draw-equipment.mjs` to regenerate these assets. Region selection and equipment actions remain independent of the illustrations.

Body loadout uses the same item records as the Compendium. Select a region, choose owned equipment and equip armor, ready or move a weapon, install an augmentation, or place carried gear. Unowned records link to the equipment shop. Equipped items appear in the region cards and loadout summary; the Loadout inventory also lists placements and opens items in the body picker. Weapon locations and carried gear placements persist with the character. Older weapons without locations display on the right arm (AI armaments use Actuators). Placement records a carrying location; item effects, ownership and shared implant/software limits retain their existing rules.

Character visualizations share the faceless diagnostic anatomy in `source/game/anatomical-template.js`. `body-diagnostics.js` creates read-only regional reports from owned augmentation mappings, equipped armor, readied weapons, resources, programs and existing notes. Body regions support pointer and keyboard inspection; thumbnails stay noninteractive. Wounds remain global because existing saves have no structured injury location. No regional injury penalties, installation bonuses or new gameplay rules are inferred. Legacy skin, hair and eye settings remain in saved appearance records, while humanoid diagnostic templates render synthetic surfaces. All ten body forms and ten AI forms retain their IDs and presets. Ship blueprints use the same restrained palette and show actual component condition on section markers.

### Galactic Information Archive

The Compendium uses `archive-data.js` for canonical record identities, taxonomy, requirements and publication validation; `archive-ui.js` for the dashboard, paginated browser, inspector, comparisons and creator picker; and `archive-manager.js` for private authoring. Its styles live in `source/shared/archive.css`. Existing catalogue objects remain the source of equipment statistics and mechanical actions. New campaign references carry descriptive facts rather than executable rules.

Favorites, bookmarks, viewing history, wishlists and named collections are stored under `archive.personal` in the existing version-1 player save. Administrator drafts use `archive.management` in that administrator's workspace. Existing saves without either field remain valid. Item inspection and cosmetic previews grant no equipment; equipping requires owned stock, and learning powers uses the existing sheet rules. Inventory, learned powers and ship components can open archive records. Creator selection updates the uncommitted loadout until its final review.

Archive publication uses the existing administrator-only board permission and revision check. The shared board is readable by campaign players: only Public and globally Unlocked references are published. GM Only, Hidden, Restricted and Undiscovered drafts and their unused categories stay private. There is no separate GM role or per-player discovery entitlement in the existing backend; those private visibility states cannot be selectively shared. Built-in shipped rules are already public and cannot be made secret through presentation overrides. Galaxy locations remain behind the existing Atlas discovery system.

The built-in catalogue has no creation/update timestamps; recent-publication panels display only actual authored campaign dates. Missing statistics are omitted. Exact catalogue duplicates receive separate deterministic references without deleting or rewriting records. Browser results render 24 records per page. `npm test` includes archive identity, privacy, import and mechanics checks; `tests/browser/archive.spec.ts` covers search, views, comparison, persistence, creator integration, publication permissions, equipment and ship inspection using local or mocked campaign data.
