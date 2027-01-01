// What people do with the components, with real keys and a real pointer. Each task gets `page`:
//   page.put(html, { dir })  shows something          page.run(text)  answers from the page
//   page.press(...keys)      the keyboard             page.click(x)   x is a path such as 'dz-stepper >> .more'
import assert from 'node:assert/strict';

const value = (tag) => `document.querySelector('${tag}').value`;
const inside = (tag, part) => `document.querySelector('${tag}').shadowRoot.querySelector('${part}')`;
const focus = (selector) => `document.querySelector('${selector}').focus()`;
const note = (events, selector) => `window.heard = []; for (const name of ${JSON.stringify(events)}) document.querySelector('${selector}').addEventListener(name, (event) => heard.push(name + (typeof event.detail === 'string' ? ':' + event.detail : '')))`;

export const tasks = {
  async 'a form says what is missing, then sends everything'(page) {
    await page.put(`<form>
      <dz-input name="name" label="Name" required></dz-input><dz-textarea name="note" value="Hi"></dz-textarea>
      <dz-select name="city" label="City" placeholder="Choose" required><dz-option value="cairo">Cairo</dz-option><dz-option value="riyadh">Riyadh</dz-option></dz-select>
      <dz-checkbox name="letter" checked>Letter</dz-checkbox><dz-switch name="quiet">Quiet</dz-switch>
      <dz-radio-group name="way" label="Way" required><dz-radio value="a">A</dz-radio><dz-radio value="b">B</dz-radio></dz-radio-group>
      <dz-slider name="part" value="30"></dz-slider><dz-stepper name="count" value="2"></dz-stepper><dz-rating name="score" value="4"></dz-rating>
      <dz-button type="submit">Send</dz-button><dz-button class="again" variant="secondary" look="subtle" type="reset">Again</dz-button></form>`);
    await page.run(`window.sent = []; document.forms[0].addEventListener('submit', (event) => { event.preventDefault(); sent.push(Object.fromEntries(new FormData(event.target))) })`);
    await page.click('dz-button');
    assert.deepEqual(await page.run('sent'), []);
    assert.equal(await page.run('document.activeElement.localName'), 'dz-input');
    assert.ok(await page.run(`${inside('dz-input', '.note')}.innerText.trim().length > 3`), 'the field says what is wrong');
    await page.press(...'Salma');
    assert.equal(await page.run(`${inside('dz-input', '.note')}.hidden`), true);
    await page.run(`document.querySelector('dz-select').value = 'riyadh'`);
    await page.click('dz-radio:nth-of-type(2)');
    await page.click('dz-button');
    const all = { name: 'Salma', note: 'Hi', city: 'riyadh', letter: 'on', way: 'b', part: '30', count: '2', score: '4' };
    assert.deepEqual(await page.run('sent'), [all]);
    await page.run(focus('dz-input'));
    await page.press('Enter');
    assert.equal(await page.run('sent.length'), 2);
    await page.click('.again');
    assert.equal(await page.run(value('dz-input')), '');
    assert.equal(await page.run(`document.querySelector('dz-radio[value=b]').checked`), false);
  },

  async 'a fieldset switches everything off and on again'(page) {
    await page.put(`<form><fieldset disabled><dz-input name="a" value="1"></dz-input><dz-button>Go</dz-button><dz-stepper value="2"></dz-stepper></fieldset></form>`);
    await page.run(note(['click'], 'dz-button'));
    assert.equal(await page.run(`${inside('dz-input', 'input')}.disabled`), true);
    await page.click('dz-button');
    assert.deepEqual(await page.run('heard'), []);
    await page.run(`document.querySelector('fieldset').disabled = false`);
    assert.equal(await page.run(`${inside('dz-input', 'input')}.disabled`), false);
    await page.click('dz-button');
    await page.click('dz-stepper >> .more');
    assert.deepEqual(await page.run('heard'), ['click']);
    assert.equal(await page.run(value('dz-stepper')), 3);
  },

  async 'buttons that are off or busy do nothing'(page) {
    await page.put(`<dz-button class="off" disabled>A</dz-button><dz-button class="busy" loading>B</dz-button>`);
    await page.run(`window.heard = []; document.body.addEventListener('click', (event) => heard.push(event.target.className))`);
    await page.click('.off');
    await page.click('.busy');
    await page.run(`document.querySelector('.busy').click()`);
    assert.deepEqual(await page.run('heard'), []);
  },

  async 'a control that starts switched off works once it is switched on'(page) {
    await page.put(`<dz-button disabled>Go</dz-button><dz-input disabled></dz-input>`);
    await page.run(note(['click'], 'dz-button'));
    await page.run(`document.querySelectorAll('dz-button, dz-input').forEach((control) => { control.disabled = false; })`);
    await page.click('dz-button');
    assert.deepEqual(await page.run('heard'), ['click']);
    assert.equal(await page.run(`${inside('dz-input', 'input')}.disabled`), false);
  },

  async 'a fault is said in the language of the page and goes when it is repaired from code'(page) {
    await page.put(`<form lang="ar"><dz-select placeholder="-" required><dz-option value="a">A</dz-option></dz-select></form>`);
    await page.run(`document.querySelector('form').requestSubmit()`);
    assert.match(await page.run(`${inside('dz-select', '.note')}.textContent`), /اختر/);
    await page.run(`document.querySelector('dz-select').value = 'a'`);
    assert.equal((await page.run(`${inside('dz-select', '.note')}.textContent`)).trim(), '');
  },

  async 'checks and switches answer the space bar'(page) {
    await page.put(`<dz-checkbox indeterminate>All</dz-checkbox><dz-switch>On</dz-switch>`);
    await page.run(note(['change'], 'dz-checkbox'));
    await page.run(focus('dz-checkbox'));
    await page.press(' ');
    assert.deepEqual(await page.run(`[document.querySelector('dz-checkbox').checked, document.querySelector('dz-checkbox').indeterminate, heard.length]`), [true, false, 1]);
    await page.run(focus('dz-switch'));
    await page.press(' ');
    assert.equal(await page.run(`document.querySelector('dz-switch').checked`), true);
  },

  async 'arrow keys follow the direction of the page'(page) {
    const parts = `<dz-radio-group value="1"><dz-radio value="1">1</dz-radio><dz-radio value="2">2</dz-radio><dz-radio value="3">3</dz-radio></dz-radio-group>
      <dz-segmented value="1"><dz-segment value="1">1</dz-segment><dz-segment value="2">2</dz-segment></dz-segmented>
      <dz-tabs value="1"><dz-tab value="1">1</dz-tab><dz-tab value="2">2</dz-tab><dz-tab-panel value="1">one</dz-tab-panel><dz-tab-panel value="2">two</dz-tab-panel></dz-tabs>
      <dz-slider value="50"></dz-slider>`;
    for (const [dir, on] of [['ltr', 'ArrowRight'], ['rtl', 'ArrowLeft']]) {
      await page.put(parts, { dir });
      await page.run(focus('dz-radio-group'));
      await page.press(on);
      await page.run(focus('dz-segmented'));
      await page.press(on);
      await page.run(focus('dz-tab'));
      await page.press(on);
      await page.run(focus('dz-slider'));
      await page.press(on);
      const all = `[${['dz-radio-group', 'dz-segmented', 'dz-tabs', 'dz-slider'].map(value)}]`;
      assert.deepEqual(await page.run(all), ['2', '2', '2', 51], dir);
      assert.deepEqual(await page.run(`[...document.querySelectorAll('dz-tab-panel')].map((panel) => panel.hidden)`), [true, false]);
    }
  },

  async 'the mark of the tabs lies under the open tab'(page) {
    for (const dir of ['ltr', 'rtl']) {
      await page.put(`<dz-tabs value="2"><dz-tab value="1">Overview</dz-tab><dz-tab value="2">Files</dz-tab></dz-tabs>`, { dir });
      await page.rest();
      const off = await page.run(`Math.abs(${inside('dz-tabs', '.mark')}.getBoundingClientRect().left - document.querySelectorAll('dz-tab')[1].getBoundingClientRect().left)`);
      assert.ok(off < 1.5, `${dir}: ${off}`);
    }
  },

  async 'the stepper keeps its limits'(page) {
    await page.put(`<dz-stepper value="2" min="1" max="3"></dz-stepper>`);
    await page.click('dz-stepper >> .more');
    await page.click('dz-stepper >> .more');
    assert.equal(await page.run(value('dz-stepper')), 3);
    await page.run(focus('dz-stepper'));
    await page.press('ArrowDown', 'ArrowDown', 'ArrowDown');
    assert.equal(await page.run(value('dz-stepper')), 1);
  },

  async 'stars are given with a press'(page) {
    for (const dir of ['ltr', 'rtl']) {
      await page.put(`<dz-rating label="Score"></dz-rating>`, { dir });
      await page.click('dz-rating >> .star-box:nth-child(4)');
      assert.equal(await page.run(value('dz-rating')), 4);
    }
  },

  async 'a code is typed, also in Arabic digits, and answers'(page) {
    await page.put(`<dz-otp label="Code" length="4"></dz-otp>`);
    await page.run(note(['complete'], 'dz-otp'));
    await page.run(focus('dz-otp'));
    await page.press('1', 'x', '2', '3', '4');
    assert.deepEqual(await page.run('heard'), ['complete']);
    assert.equal(await page.run(value('dz-otp')), '1234');
    await page.run(`Object.assign(document.querySelector('dz-otp'), { state: 'wrong', message: 'Not this one' })`);
    assert.equal(await page.run(`${inside('dz-otp', '#note')}.innerText.trim()`), 'Not this one');
    await page.press('Backspace');
    assert.equal(await page.run(`document.querySelector('dz-otp').state`), '');
    await page.run(`{ const field = ${inside('dz-otp', 'input')}; field.value = '٥٦٧٨'; field.dispatchEvent(new Event('input', { bubbles: true, composed: true })) }`);
    assert.equal(await page.run(value('dz-otp')), '5678');
  },

  async 'a menu works with the pointer and the keyboard'(page) {
    await page.put(`<dz-menu><dz-button slot="trigger">Options</dz-button><dz-menu-item class="a">Apple</dz-menu-item><dz-menu-item class="b" disabled>Banana</dz-menu-item><dz-menu-item class="c">Cherry</dz-menu-item></dz-menu><p class="else">Else</p>`);
    await page.run(`window.heard = []; for (const item of document.querySelectorAll('dz-menu-item')) item.addEventListener('click', () => heard.push(item.className))`);
    const open = `document.querySelector('dz-menu').open`;
    await page.click('dz-button');
    assert.equal(await page.run(open), true);
    await page.press('ArrowDown', 'Enter');
    assert.deepEqual(await page.run('heard'), ['c']);
    assert.equal(await page.run('document.activeElement.localName'), 'dz-button');
    await page.press('ArrowDown', 'c', 'Escape');
    assert.equal(await page.run(open), false);
    await page.click('dz-button');
    await page.click('dz-menu-item');
    assert.deepEqual(await page.run('heard'), ['c', 'a']);
    await page.click('dz-button');
    await page.run(`document.querySelector('.else').scrollIntoView()`);
    await page.click({ x: 700, y: 500 });
    assert.equal(await page.run(open), false);
  },

  async 'accordions of one name close each other'(page) {
    await page.put(`<dz-accordion name="a" heading="One" open>1</dz-accordion><dz-accordion name="a" heading="Two">2</dz-accordion>`);
    await page.click('dz-accordion:nth-of-type(2) >> button');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('dz-accordion')].map((item) => item.open)`), [false, true]);
  },

  async 'a dialog opens, closes and can be locked'(page) {
    await page.put(`<dz-button>Open</dz-button><dz-dialog heading="Sure?">Text<dz-button slot="footer">Yes</dz-button></dz-dialog>`);
    await page.run(`document.querySelector('dz-button').addEventListener('click', () => document.querySelector('dz-dialog').show()); ${note(['close'], 'dz-dialog')}`);
    const open = `document.querySelector('dz-dialog').open && ${inside('dz-dialog', 'dialog')}.open`;
    await page.click('dz-button');
    assert.equal(await page.run(open), true);
    await page.press('Escape');
    assert.equal(await page.run(open), false);
    await page.click('dz-button');
    await page.rest();
    await page.click({ x: 10, y: 10 });
    assert.equal(await page.run(open), false);
    assert.deepEqual(await page.run('heard'), ['close', 'close']);
    await page.run(`document.querySelector('dz-dialog').locked = true`);
    await page.click('dz-button');
    await page.rest();
    await page.press('Escape');
    await page.click({ x: 10, y: 10 });
    assert.equal(await page.run(open), true);
  },

  async 'a toast lies over a dialog and answers'(page) {
    await page.put(`<dz-dialog heading="A" open>Text</dz-dialog><dz-toaster></dz-toaster>`);
    await page.run(`window.heard = []; document.querySelector('dz-toaster').show({ heading: 'Copied', duration: 0, action: { label: 'Undo', run: () => heard.push('undo') } })`);
    await page.rest();
    assert.equal(await page.run(`document.querySelector('dz-toaster').matches(':popover-open')`), true);
    await page.run(`${inside('dz-dialog', 'dialog')}.close()`);
    await page.click('dz-toaster >> .action');
    await page.rest();
    assert.deepEqual(await page.run('heard'), ['undo']);
    assert.equal(await page.run(`${inside('dz-toaster', '.toast')} === null`), true);
  },

  async 'a tooltip comes with the keyboard and goes with Escape'(page) {
    await page.put(`<a href="#x">First</a><dz-tooltip text="More about it"><button>Here</button></dz-tooltip>`);
    await page.run(`document.querySelector('a').focus()`);
    await page.press('Tab');
    const open = `${inside('dz-tooltip', '.box')}.matches(':popover-open')`;
    if (!(await page.run(`document.activeElement.localName === 'button'`))) await page.run(`document.querySelector('button').focus({ focusVisible: true })`);
    assert.equal(await page.run(open), true);
    await page.press('Escape');
    assert.equal(await page.run(open), false);
  },

  async 'pages are turned and nothing jumps'(page) {
    await page.put(`<dz-pagination page="1" pages="20"></dz-pagination>`);
    await page.click('dz-pagination >> .after');
    assert.equal(await page.run(`document.querySelector('dz-pagination').page`), 2);
    const counts = [];
    for (const now of [1, 4, 5, 10, 17, 20]) {
      await page.run(`document.querySelector('dz-pagination').page = ${now}`);
      counts.push(await page.run(`document.querySelector('dz-pagination').shadowRoot.querySelectorAll('.page, .gap').length`));
    }
    assert.deepEqual(counts, [7, 7, 7, 7, 7, 7]);
  },

  async 'files are checked and can be taken away'(page) {
    await page.put(`<form><dz-file-drop name="files" text="Drop" accept=".pdf,image/*" multiple></dz-file-drop></form>`);
    await page.run(`{ const data = new DataTransfer(); data.items.add(new File(['a'], 'a.pdf')); data.items.add(new File(['b'], 'b.exe')); data.items.add(new File(['c'], 'c.png', { type: 'image/png' }));
      ${inside('dz-file-drop', '.area')}.dispatchEvent(new DragEvent('drop', { dataTransfer: data, bubbles: true, cancelable: true })) }`);
    const names = `new FormData(document.forms[0]).getAll('files').map((file) => file.name)`;
    assert.deepEqual(await page.run(names), ['a.pdf', 'c.png']);
    await page.click('dz-file-drop >> li button');
    assert.deepEqual(await page.run(names), ['c.png']);
  },

  async 'a tag and a message leave when asked'(page) {
    await page.put(`<dz-tag removable>Cairo</dz-tag><dz-message closable heading="A">B</dz-message>`);
    await page.click('dz-tag >> button');
    await page.click('dz-message >> button');
    assert.deepEqual(await page.run(`[document.querySelector('dz-tag').hidden, document.querySelector('dz-message').hidden]`), [true, true]);
  },

  async 'numbers keep their order in Arabic'(page) {
    await page.put(`<dz-number value="48200" format="money" lang="ar"></dz-number>`, { dir: 'rtl' });
    await page.rest();
    const order = await page.run(`[...${inside('dz-number', '.run')}.children].map((part) => part.getBoundingClientRect().left).every((left, index, all) => !index || left > all[index - 1])`);
    assert.equal(order, true);
  },

  async 'the one color reaches every part'(page) {
    await page.put(`<dz-button variant="accent">Save</dz-button>`);
    const color = `getComputedStyle(${inside('dz-button', '.button')}).backgroundColor`;
    const before = await page.run(color);
    await page.run(`document.documentElement.style.setProperty('--dz-brand', '#0b7a5b')`);
    await page.rest();
    assert.notEqual(await page.run(color), before);
    await page.run(`document.documentElement.style.removeProperty('--dz-brand')`);
  },
};
