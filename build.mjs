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
console.log('Web build OK -> www/');
