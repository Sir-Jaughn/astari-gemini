const esbuild = require('esbuild');
const fs = require('node:fs');
const options = {
  entryPoints: {portal:'source/portal.tsx', game:'source/game/main.tsx', 'atlas/app':'source/atlas/main.tsx'},
  bundle: true,
  splitting: true,
  metafile: true,
  format: 'esm',
  target: 'es2021',
  jsx: 'automatic',
  outdir: '.',
  chunkNames: 'assets/chunks/[name]-[hash]',
  define: {'process.env.NODE_ENV': '"production"'},
  legalComments: 'eof',
  minify: false
};
function writeAtlasManifest(metafile) {
  const entry = Object.entries(metafile.outputs).find(([, output]) => output.entryPoint === 'source/atlas/space-view.ts')?.[0];
  if (!entry || !/^assets\/chunks\/space-view-[A-Z0-9]{8}\.js$/.test(entry)) throw new Error('The build did not emit the 3D atlas entry.');
  fs.writeFileSync('assets/atlas-3d.json', JSON.stringify({entry:entry.slice('assets/'.length)})+'\n');
}
function copyStyles() {
  fs.mkdirSync('assets', {recursive: true});
  fs.writeFileSync('assets/game.css', fs.readFileSync('source/game/game.css','utf8').replaceAll('assets/images/', 'images/'));
  fs.copyFileSync('source/shared/motion.css','assets/motion.css');
  fs.copyFileSync('source/shared/theme.css','assets/theme.css');
  fs.copyFileSync('source/shared/workspace.css','assets/workspace.css');
  fs.copyFileSync('source/shared/console.css','assets/console.css');
  fs.copyFileSync('source/shared/hud.css','assets/hud.css');
  fs.copyFileSync('source/shared/command.css','assets/command.css');
  fs.copyFileSync('source/shared/appearance.css','assets/appearance.css');
  fs.copyFileSync('source/shared/body-equipment.css','assets/body-equipment.css');
  fs.copyFileSync('source/shared/archive.css','assets/archive.css');
  fs.copyFileSync('source/atlas/immersive.css','atlas/immersive.css');
}
if (require.main === module) {
  // Keep immutable chunks: cached pages and open tabs may still import older versions.
  const result = esbuild.buildSync(options);
  writeAtlasManifest(result.metafile);
  copyStyles();
  console.log('Built React portal, game, atlas, shared chunks and styles.');
}
module.exports = {options, copyStyles, writeAtlasManifest};
