const esbuild = require('esbuild');
const fs = require('node:fs');
const path = require('node:path');
const {options, copyStyles} = require('../build.cjs');

process.chdir(path.join(__dirname, '..'));
(async () => {
  const context = await esbuild.context(options);
  await context.rebuild();
  copyStyles();
  await context.watch();
  for (const file of ['source/game/game.css', 'source/shared/motion.css', 'source/shared/theme.css', 'source/shared/workspace.css', 'source/atlas/immersive.css']) fs.watch(file, copyStyles);
  require('../dev-server.cjs');
  console.log('Watching React/TypeScript and styles. Refresh the browser after editing.');
})().catch(error => {console.error(error); process.exitCode = 1;});
