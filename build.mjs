import { build } from 'esbuild';
import { mkdirSync, copyFileSync } from 'node:fs';

mkdirSync('www', { recursive: true });
await build({
  entryPoints: ['src/native.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2020',
  outfile: 'www/native.js',
});
copyFileSync('src/index.html', 'www/index.html');
copyFileSync('src/logo.png', 'www/logo.png');
copyFileSync('src/logo-m.png', 'www/logo-m.png');
console.log('Web build OK -> www/');
