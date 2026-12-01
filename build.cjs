const esbuild = require('esbuild');
const fs = require('node:fs');
const options = {
  entryPoints: {portal:'source/portal.tsx', game:'source/game/main.tsx', 'atlas/app':'source/atlas/main.tsx'},
  bundle: true,
  splitting: true,
  format: 'esm',
  target: 'es2021',
  jsx: 'automatic',
  outdir: '.',
  chunkNames: 'assets/chunks/[name]-[hash]',
  define: {'process.env.NODE_ENV': '"production"'},
  legalComments: 'eof',
  minify: false
};
function copyStyles() {
  fs.mkdirSync('assets', {recursive: true});
  fs.writeFileSync('assets/game.css', fs.readFileSync('source/game/game.css','utf8').replaceAll('assets/images/', 'images/'));
  fs.copyFileSync('source/shared/motion.css','assets/motion.css');
}
if (require.main === module) {
  // Only remove obsolete generated shared chunks; all source and image assets remain.
  if (fs.existsSync('assets/chunks')) {
    for (const file of fs.readdirSync('assets/chunks')) {
      if (/^chunk-[A-Z0-9]{8}\.js$/.test(file)) fs.unlinkSync('assets/chunks/'+file);
    }
  }
  esbuild.buildSync(options);
  copyStyles();
  console.log('Built React portal, game, atlas, shared chunks and styles.');
}
module.exports = {options, copyStyles};
