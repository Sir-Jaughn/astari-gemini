# Astari Gemini portal v0.35.7

## Deploy the update

This is an update for the existing GitHub Pages repository.
Upload only the seven files inside the public folder to the root of the main
branch and commit the replacement files. Keep the existing game.html,
config.js and .nojekyll files in the repository.

The portal now uses React 18.3.1 and React DOM, bundled locally with their
MIT license. The browser tab uses logo.svg. The sign-in screen, access
approval, account workspace controls, admin console, notifications and
loading states are rendered by React. The existing game workspace is loaded
through the same interface, preserving game features and the Supabase data
contract.

The Supabase client remains pinned to its existing version (2.119.2).
No database migration is necessary.

## Develop the portal

The source folder contains the React JSX components and the controller.
Install esbuild with npm install, then run npm run build to regenerate
public/portal.js. The React UMD distributions in public are included so
the deployed application does not need to fetch React from a third-party CDN.

The existing game.html and config.js are needed alongside the update files
for local testing or a full deployment.
