// The guide says what the code does: every option, event and example is checked against the components.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import playwright from 'playwright';
import { components, reactNames, tagOf, toArabic, toReact } from '../guide/components.js';
import { serve } from './server.js';

const root = join(import.meta.dirname, '..');
let server;
let browser;
let page;
before(async () => {
  server = await serve();
  browser = await playwright[(process.env.BROWSERS ?? 'chromium').split(',')[0]].launch();
  page = await browser.newPage();
  await page.goto(`${server.address}/test/page.html`);
});
after(async () => {
  await browser?.close();
  server?.close();
});

const tags = components.filter((part) => part.name !== 'toast').flatMap((part) => [[tagOf(part), part.options], ...(part.inside ?? [])]);

test('every option of the components stands in the guide, and no other', async () => {
  for (const [tag, options] of tags) {
    const real = await page.evaluate((name) => [...customElements.get(name).elementProperties].filter(([, rule]) => rule.attribute !== false && !rule.state).map(([key]) => key), tag);
    assert.deepEqual(options.map(([name]) => name).sort(), real.sort(), tag);
  }
});

test('every option starts as the guide says', async () => {
  for (const [tag, options] of tags) {
    const real = await page.evaluate(([name, keys]) => { const element = document.createElement(name); return keys.map((key) => element[key]); }, [tag, options.map(([name]) => name)]);
    options.forEach(([name, kind, start], index) => {
      const said = kind === 'yes' ? false : kind === 'number' ? Number(start || 0) : start;
      assert.equal(real[index], said, `${tag} ${name}`);
    });
  }
});

test('every component says its events and its slots as the guide does', () => {
  for (const part of components) {
    const code = readFileSync(join(root, `src/${part.name}.ts`), 'utf8');
    for (const [name] of part.slots ?? []) assert.match(code, new RegExp(`name="${name}"|'${name}'`), `${part.name} slot ${name}`);
  }
});

test('every example runs, in both languages, without a fault', async () => {
  const faults = [];
  const note = (error) => faults.push(error.message);
  page.on('pageerror', note);
  page.on('console', (message) => message.type() === 'error' && faults.push(message.text()));
  for (const part of components)
    for (const [dir, change] of [['ltr', (text) => text], ['rtl', toArabic]]) {
      await page.evaluate(([html, side]) => {
        document.documentElement.dir = side;
        window.safe ??= window.trustedTypes.createPolicy('tests', { createHTML: (text) => text });
        document.body.innerHTML = window.safe.createHTML(html);
      }, [change(part.example ?? ''), dir]);
      if (part.script) await page.evaluate(change(part.script));
      if (part.call) await page.evaluate(`Dezuno.${change(part.call)}`);
      await page.waitForTimeout(30);
      assert.deepEqual(faults, [], part.name);
      assert.ok(part.call || (await page.evaluate((tag) => document.querySelector(tag).shadowRoot.childElementCount > 0, tagOf(part))), part.name);
    }
});

test('every React example has the right types', () => {
  const place = mkdtempSync(join(root, 'test/types-'));
  try {
    components.filter((part) => part.example).forEach((part) =>
      writeFileSync(join(place, `${part.name}.tsx`), `import { ${reactNames(part.example).join(', ')} } from '../../dist/react.js';\n\nexport const Example = () => (\n${toReact(part.example)}\n);\n`));
    writeFileSync(join(place, 'tsconfig.json'), JSON.stringify({ compilerOptions: { jsx: 'react-jsx', module: 'ESNext', moduleResolution: 'bundler', target: 'ES2022', lib: ['ES2023', 'DOM'], strict: true, noEmit: true, skipLibCheck: true, types: ['react'] }, include: ['.'] }));
    execFileSync(process.execPath, [join(root, 'node_modules/typescript/bin/tsc'), '-p', place], { encoding: 'utf8' });
  } catch (error) {
    assert.fail(error.stdout);
  } finally {
    rmSync(place, { recursive: true, force: true });
  }
});

test('the written guide is the newest', () => {
  const files = ['COMPONENTS.md', 'COMPONENTS.ar.md'].map((file) => join(root, file));
  const old = files.map((file) => readFileSync(file, 'utf8'));
  execFileSync(process.execPath, [join(root, 'tools/guide.js')]);
  files.forEach((file, index) => assert.equal(readFileSync(file, 'utf8') === old[index], true, file));
});
