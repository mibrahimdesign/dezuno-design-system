// Makes dist: the modules with their types, one file for plain HTML pages, and the styles with the font.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { build } from 'vite';

const root = join(import.meta.dirname, '..');
const dist = join(root, 'dist');
const require = createRequire(import.meta.url);

rmSync(dist, { recursive: true, force: true });
execFileSync(process.execPath, [require.resolve('typescript/bin/tsc')], { cwd: root, stdio: 'inherit' });

// A plain page has no build, so it gets everything in one file. It also works when the page is opened by a double click.
await build({
  root,
  logLevel: 'warn',
  build: {
    outDir: dist,
    emptyOutDir: false,
    target: 'es2022',
    lib: { entry: join(dist, 'index.js'), name: 'Dezuno', formats: ['iife'], fileName: () => 'dezuno.js' },
  },
});

cpSync(join(root, 'src/theme.css'), join(dist, 'theme.css'));

// The font, without the letters of Vietnamese.
const font = dirname(require.resolve('@fontsource-variable/readex-pro/package.json'));
const faces = readFileSync(join(font, 'index.css'), 'utf8')
  .split(/(?=\/\* readex)/)
  .filter((face) => !face.includes('vietnamese'));
mkdirSync(join(dist, 'fonts'), { recursive: true });
for (const face of faces) {
  const name = /files\/([\w-]+\.woff2)/.exec(face)?.[1];
  if (name) cpSync(join(font, 'files', name), join(dist, 'fonts', name));
}
writeFileSync(join(dist, 'fonts.css'), faces.join('').replaceAll('./files/', './fonts/'));
cpSync(join(font, 'LICENSE'), join(dist, 'fonts', 'OFL.txt'));
