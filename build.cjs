const esbuild = require('esbuild');
esbuild.buildSync({
  entryPoints: ['source/portal.jsx'],
  bundle: true,
  format: 'iife',
  target: 'es2021',
  jsx: 'transform',
  outfile: 'portal.js',
  legalComments: 'eof',
  minify: false
});
console.log('Built portal.js.');
