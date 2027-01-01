// Makes docs: the page that GitHub Pages shows.
import { join } from 'node:path';
import { build } from 'vite';

const root = join(import.meta.dirname, '..');
await build({ root: join(root, 'demo'), base: './', logLevel: 'warn', build: { outDir: join(root, 'docs'), emptyOutDir: true, target: 'es2022' } });
