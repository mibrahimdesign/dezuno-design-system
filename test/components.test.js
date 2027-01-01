// Runs the tasks in the browsers of Playwright: BROWSERS=chromium,firefox,webkit npm test
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import playwright from 'playwright';
import { serve } from './server.js';
import { tasks } from './tasks.js';

for (const name of (process.env.BROWSERS ?? 'chromium').split(',')) {
  describe(name, () => {
    let server;
    let browser;
    before(async () => {
      server = await serve();
      browser = await playwright[name].launch();
    });
    after(async () => {
      await browser?.close();
      server?.close();
    });
    for (const [title, task] of Object.entries(tasks)) {
      test(title, async () => {
        const tab = await browser.newPage({ viewport: { width: 1000, height: 700 } });
        const faults = [];
        tab.on('pageerror', (error) => faults.push(error.message));
        tab.on('console', (message) => message.type() === 'error' && faults.push(message.text()));
        await tab.goto(`${server.address}/test/page.html`);
        const settle = () => tab.evaluate(() => new Promise((done) => requestAnimationFrame(() => setTimeout(done, 20))));
        const at = async (path) => {
          if (typeof path !== 'string') return path;
          const box = await tab.evaluate((steps) => {
            let element = document.querySelector(steps[0]);
            for (const step of steps.slice(1)) element = element.shadowRoot.querySelector(step);
            element.scrollIntoView({ block: 'nearest' });
            const { left, top, width, height } = element.getBoundingClientRect();
            return { x: left + width / 2, y: top + height / 2 };
          }, path.split(' >> '));
          return box;
        };
        await task({
          put: async (html, { dir = 'ltr' } = {}) => {
            await tab.evaluate(([text, side]) => {
              document.documentElement.dir = side;
              window.safe ??= window.trustedTypes?.createPolicy('tests', { createHTML: (html) => html }) ?? { createHTML: (html) => html };
              document.body.innerHTML = window.safe.createHTML(text);
            }, [html, dir]);
            await settle();
          },
          run: async (text) => {
            const answer = await tab.evaluate(text);
            await settle();
            return answer;
          },
          click: async (path) => {
            const { x, y } = await at(path);
            await tab.mouse.click(x, y);
            await settle();
          },
          press: async (...keys) => {
            for (const key of keys) await tab.keyboard.press(key);
            await settle();
          },
          rest: () => tab.waitForTimeout(650),
        });
        assert.deepEqual(faults, []);
        await tab.close();
      });
    }
  });
}
