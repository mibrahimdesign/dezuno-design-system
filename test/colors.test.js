// One color is enough, whatever it is: the words stay readable on 504 brand colors, light and dark.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import playwright from 'playwright';
import { serve } from './server.js';

test('words on every brand color can be read', async () => {
  const server = await serve();
  const browser = await playwright[(process.env.BROWSERS ?? 'chromium').split(',')[0]].launch();
  try {
    const page = await browser.newPage();
    await page.goto(`${server.address}/test/page.html`);
    const low = await page.evaluate(() => {
      const pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      const dot = (color, under) => {
        for (const fill of [under, color]) if (fill) { pen.fillStyle = fill; pen.fillRect(0, 0, 1, 1); }
        return [...pen.getImageData(0, 0, 1, 1).data].slice(0, 3);
      };
      const light = (parts) => parts.map((part) => part / 255).map((part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4)).reduce((sum, part, index) => sum + part * [0.2126, 0.7152, 0.0722][index], 0);
      const contrast = (one, two) => { const [dim, bright] = [light(one), light(two)].sort((a, b) => a - b); return (bright + 0.05) / (dim + 0.05); };
      const probe = document.body.appendChild(document.createElement('i'));
      const color = (name) => { probe.style.color = `var(--dz-color-${name})`; return getComputedStyle(probe).color; };
      const pairs = [['text-on-brand', 'bg-brand'], ['text-on-brand', 'bg-brand-hover'], ['text-brand', 'bg-default'], ['text-brand', 'bg-brand-soft']];
      const out = [];
      for (const theme of ['light', 'dark']) {
        document.documentElement.dataset.theme = theme;
        for (let hue = 0; hue < 360; hue += 15) for (const full of [20, 60, 100]) for (const bright of [5, 20, 35, 50, 65, 80, 95]) {
          document.documentElement.style.setProperty('--dz-brand', `hsl(${hue} ${full}% ${bright}%)`);
          for (const [words, ground] of pairs) {
            const under = dot(color(ground), color('bg-default'));
            const answer = contrast(dot(color(words), `rgb(${under})`), under);
            if (answer < 4.5) out.push(`${theme} ${hue} ${full} ${bright} ${words} on ${ground}: ${answer.toFixed(2)}`);
          }
        }
      }
      return out;
    });
    assert.deepEqual(low, []);
  } finally {
    await browser.close();
    server.close();
  }
});
