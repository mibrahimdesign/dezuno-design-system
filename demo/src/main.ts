// The page of the Dezuno Design System. It is made with its own components.
import { html, nothing, render } from 'lit';
import type { TemplateResult } from 'lit';
import { keyed } from 'lit/directives/keyed.js';
import '../../dist/theme.css';
import '../../dist/fonts.css';
import '../../dist/index.js';
import type { DzDialog, DzOtp } from '../../dist/index.js';
import './page.css';
import { groups, line, pictures } from './parts.js';
import type { Part } from './parts.js';
import { Trial } from './try.js';
import { words } from './words.js';
import type { Language } from './words.js';

const repo = 'https://github.com/mibrahimdesign/dezuno-design-system';
/** Where people ask for the full version. This is the only place for it on the page. */
const contact = 'https://www.linkedin.com/in/mohamedibrahimdesigner';
const brands = ['#2a57d9', '#0b7a5b', '#c2410c', '#7c3aed', '#be185d', '#17181d'];
const root = document.documentElement;
const page = document.querySelector<HTMLElement>('#page') as HTMLElement;
const query = new URLSearchParams(location.search);

let language: Language = query.get('lang') === 'ar' ? 'ar' : 'en';
let dark = query.get('theme') !== 'light';
let brand = brands[0] as string;
let trial: Trial | undefined;
let copied = false;

const htmlStart = `<link rel="stylesheet" href="dezuno/theme.css" />
<link rel="stylesheet" href="dezuno/fonts.css" />
<script src="dezuno/dezuno.js" defer></script>

<dz-button variant="accent">Save changes</dz-button>`;
const reactStart = `import "dezuno-design-system/theme.css";
import "dezuno-design-system/fonts.css";
import { DzButton, DzInput } from "dezuno-design-system/react";

export const Form = () => (
  <form>
    <DzInput label="Email" type="email" name="email" required />
    <DzButton type="submit" variant="accent">Save changes</DzButton>
  </form>
);`;

const logo = (): TemplateResult => html`<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><path class="logo-stem" d="M24 6V58H12V22.5L4 27V14.5L16 6Z" /><path d="M30 6H34A26 26 0 0 1 34 58H30V46H34A14 14 0 0 0 34 18H30Z" /></svg>`;

const tagOf = (name: string): string => `<dz-${name}>`;

async function copy(text: string): Promise<void> {
  await navigator.clipboard.writeText(text).catch(() => undefined);
  copied = true;
  draw();
  setTimeout(() => {
    copied = false;
    draw();
  }, 1600);
}

function open(part: Part): void {
  trial = new Trial(part.name, language, draw);
  draw();
  page.querySelector<DzDialog>('.code-window')?.show();
}

const tile = (part: Part): TemplateResult => html`<div class="tile ${part.full ? 'full' : part.wide ? 'wide' : ''}">
  <div class="tile-show">${part.show(words[language].d)}</div>
  <button class="tile-name" type="button" aria-haspopup="dialog" @click=${() => open(part)}><code dir="ltr">${tagOf(part.name)}</code></button>
</div>`;

const template = (): TemplateResult => {
  const w = words[language];
  return html`
    <a class="skip" href="#parts">${w.skip}</a>
    <header class="top">
      <a class="brand" href="#top" aria-label="Dezuno Design System">${logo()}<span dir="ltr">dezuno</span></a>
      <nav><a href="#parts">${w.nav.parts}</a><a href="#color">${w.nav.color}</a><a href="#start">${w.nav.start}</a></nav>
      <div class="tools">
        <dz-switch .checked=${dark} @change=${(event: Event) => set({ dark: (event.target as HTMLInputElement).checked })}>${w.theme}</dz-switch>
        <dz-button size="medium" variant="secondary" lang=${language === 'en' ? 'ar' : 'en'} @click=${() => set({ language: language === 'en' ? 'ar' : 'en' })}>${w.other}</dz-button>
      </div>
    </header>

    <main id="top">
      <section class="hero">
        <div class="hero-words">
          <h1>${w.hero.head}</h1>
          <p>${w.hero.text}</p>
          <div class="row"><a class="go" href="#parts">${w.hero.go}</a><a class="go quiet" href="#start">${w.hero.start}</a></div>
        </div>
        <div class="board">
          <div class="panel board-code">
            <div class="board-head"><dz-avatar name="Salma Adel" color="blue"></dz-avatar><div><h2>${w.stage.hi}</h2><p>${w.stage.sent}</p></div></div>
            <dz-otp class="stage-code" label=${w.stage.code} message=""></dz-otp>
            <div class="board-foot"><dz-switch checked>${w.stage.trust}</dz-switch><dz-button class="stage-go" variant="accent" disabled>${w.stage.go}</dz-button></div>
          </div>
          <dz-stat-card heading=${w.d.sales} value="48200" was="41900" format="currency" currency="USD" text=${w.d.since} values="28,31,30,36,34,41,39,48"><span slot="icon" class="pic">${line(pictures.chart)}</span></dz-stat-card>
          <div class="panel board-goal"><dz-ring value="72" size="large" label=${w.d.goal}>72%</dz-ring><dz-segmented label=${w.d.goal} value="week"><dz-segment value="day">${w.d.day}</dz-segment><dz-segment value="week">${w.d.week}</dz-segment><dz-segment value="month">${w.d.month}</dz-segment></dz-segmented></div>
        </div>
      </section>

      <section id="parts">
        <div class="section-head"><h2>${w.parts.head}</h2><p>${w.parts.text}</p></div>
        ${(Object.keys(groups) as (keyof typeof groups)[]).map((key) => html`<h3 class="group">${w.groups[key]} <span>${new Intl.NumberFormat(language).format(groups[key].length)}</span></h3><div class="grid">${groups[key].map(tile)}</div>`)}
      </section>

      <section id="color" class="split">
        <div class="section-head">
          <h2>${w.color.head}</h2><p>${w.color.text}</p>
          <div class="swatches" role="group" aria-label=${w.color.pick}>
            ${brands.map((color) => html`<button type="button" class="swatch" data-color=${color} aria-label=${color} aria-pressed=${color === brand ? 'true' : 'false'} @click=${() => set({ brand: color })}></button>`)}
            <label class="own"><input type="color" .value=${brand} aria-label=${w.color.pick} @input=${(event: Event) => set({ brand: (event.target as HTMLInputElement).value })} /></label>
          </div>
        </div>
        <div class="palette">
          <div class="palette-show">
            <dz-ring value="68" label=${w.d.goal}>68%</dz-ring>
            <div class="palette-words"><div class="row"><dz-button variant="accent">${w.d.save}</dz-button><dz-button variant="secondary">${w.d.cancel}</dz-button></div><dz-slider shown label=${w.d.budget} value="55" unit="%"></dz-slider><div class="row"><dz-switch checked>${w.d.quiet}</dz-switch><dz-checkbox checked>${w.d.gift}</dz-checkbox><dz-badge variant="primary">${w.d.fresh}</dz-badge></div></div>
          </div>
          <div class="code" dir="ltr" tabindex="0" role="group" aria-label="Code"><pre><code>${`:root {\n  --dz-brand: ${brand};\n}`}</code></pre></div>
        </div>
      </section>

      <section id="start" class="split">
        <div class="section-head"><h2>${w.start.head}</h2><p>${w.start.text}</p></div>
        <dz-tabs value="html">
          <dz-tab value="html">HTML</dz-tab><dz-tab value="react">React</dz-tab>
          <dz-tab-panel value="html"><div class="code" dir="ltr" tabindex="0" role="group" aria-label="Code"><pre><code>${htmlStart}</code></pre></div></dz-tab-panel>
          <dz-tab-panel value="react"><div class="code" dir="ltr" tabindex="0" role="group" aria-label="Code"><pre><code>${reactStart}</code></pre></div></dz-tab-panel>
        </dz-tabs>
      </section>

      <section class="next">
        <div><h2>${w.next.head}</h2><p>${w.next.text}</p><div class="row"><a class="go" href=${contact}>${w.next.ask}</a><a class="go quiet" href="${repo}/issues">${w.next.say}</a></div></div>
      </section>
    </main>
    <footer>${logo()}<span>${w.foot}</span><a href=${repo}>GitHub</a></footer>

    <dz-dialog class="code-window" heading=${trial ? `dz-${trial.part.name}` : ''}>
      ${trial?.draw(w, html`<dz-button variant="accent" size="medium" @click=${() => copy(trial?.code ?? '')}>${copied ? w.copied : w.copy}</dz-button>`) ?? nothing}
    </dz-dialog>
  `;
};

function draw(): void {
  root.lang = language;
  root.dir = language === 'ar' ? 'rtl' : 'ltr';
  root.dataset['theme'] = dark ? 'dark' : 'light';
  document.title = words[language].title;
  root.style.setProperty('--dz-brand', brand);
  // A new language starts the components again, so that their own words change too.
  render(html`${keyed(language, template())}`, page);
  page.querySelectorAll<HTMLElement>('[data-color]').forEach((button) => button.style.setProperty('--color', button.dataset['color'] ?? ''));
}

function set(next: { language?: Language; dark?: boolean; brand?: string }): void {
  language = next.language ?? language;
  trial = undefined;
  dark = next.dark ?? dark;
  brand = next.brand ?? brand;
  draw();
}

/** The code in the first picture writes itself, until somebody takes over. */
const wait = (time: number): Promise<void> => new Promise((done) => setTimeout(done, time));

async function play(): Promise<void> {
  await wait(900);
  for (;;) {
    const field = page.querySelector<DzOtp>('.stage-code');
    const go = page.querySelector<HTMLElement & { disabled: boolean }>('.stage-go');
    if (!field || !go) return;
    const seen = field.getBoundingClientRect();
    if (document.hidden || field.matches(':focus-within') || seen.bottom < 0 || seen.top > innerHeight) {
      await wait(800);
      continue;
    }
    go.disabled = true;
    field.state = '';
    field.message = '';
    field.value = '';
    await wait(900);
    for (const digit of '482913') {
      if (field.matches(':focus-within')) break;
      field.value += digit;
      await wait(190);
    }
    if (field.matches(':focus-within')) continue;
    field.state = 'checking';
    await wait(1300);
    field.state = 'right';
    field.message = words[language].stage.right;
    go.disabled = false;
    await wait(4200);
  }
}

draw();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) void play();
