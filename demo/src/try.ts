// The window of one component: it runs, every option can be turned on, and the code follows.
import { html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { components, tagOf, toArabic, toReact } from '../../guide/components.js';
import type { Guide, Option } from '../../guide/components.js';
import { toast } from '../../dist/index.js';
import type { DzDialog, DzOtp, ToastOptions } from '../../dist/index.js';
import type { Language, Words } from './words.js';

type Value = string | boolean;

/** Options that have a control of their own in the picture. */
const leftOut: Record<string, string[]> = { menu: ['open'], dialog: ['open'], toast: ['action'] };

export class Trial {
  readonly part: Guide;
  /** What people see and press. */
  readonly stage = document.createElement('div');
  values = new Map<string, Value>();
  react = false;
  /** The same elements, asleep: the code is read from here. */
  private readonly model: HTMLElement;
  private readonly language: Language;
  private readonly redraw: () => void;

  constructor(name: string, language: Language, redraw: () => void) {
    this.part = components.find((part) => part.name === name) as Guide;
    this.language = language;
    this.redraw = redraw;
    const source = this.part.example ?? '';
    this.model = new DOMParser().parseFromString(language === 'ar' ? toArabic(source) : source, 'text/html').body;
    this.stage.className = 'try-stage';
    for (const node of this.model.childNodes) this.stage.append(document.importNode(node, true));
    for (const [option, kind, start] of this.part.options) this.values.set(option, this.read(option, kind, start));
    if (this.part.call) for (const [, key, text] of (language === 'ar' ? toArabic(this.part.call) : this.part.call).matchAll(/^ {2}(\w+): "([^"]*)"/gm)) this.values.set(key as string, text as string);
    this.prepare();
  }

  private get live(): HTMLElement | null {
    return this.stage.querySelector(tagOf(this.part));
  }

  private get asleep(): Element | null {
    return this.model.querySelector(tagOf(this.part));
  }

  private read(option: string, kind: string, start: string): Value {
    const { asleep } = this;
    return kind === 'yes' ? Boolean(asleep?.hasAttribute(option)) : (asleep?.getAttribute(option) ?? start);
  }

  private prepare(): void {
    const { live, stage } = this;
    for (const link of stage.querySelectorAll('a')) link.addEventListener('click', (event) => event.preventDefault());
    for (const button of stage.querySelectorAll('dz-dialog dz-button')) button.addEventListener('click', () => (live as DzDialog).close());
    live?.addEventListener('complete', () => {
      const field = live as DzOtp;
      field.state = 'checking';
      setTimeout(() => this.set('state', field.value === '482913' ? 'right' : 'wrong'), 900);
    });
    // What people do to the component itself also shows in the code.
    for (const event of ['change', 'toggle'])
      live?.addEventListener(event, () => {
        for (const option of ['value', 'checked', 'page', 'open', 'state']) if (this.values.has(option)) this.note(option, (live as unknown as Record<string, Value | number>)[option] as Value);
        this.redraw();
      });
  }

  private note(option: string, given: Value | number): void {
    const [, kind, start] = this.part.options.find(([name]) => name === option) as Option;
    const value = typeof given === 'boolean' ? given : String(given);
    this.values.set(option, value);
    const plain = kind === 'yes' ? !value : value === start || value === '';
    if (plain) this.asleep?.removeAttribute(option);
    else this.asleep?.setAttribute(option, value === true ? '' : String(value));
  }

  set(option: string, value: Value): void {
    this.note(option, value);
    const { live, asleep } = this;
    if (live && asleep) {
      // A property also answers when people have already changed it by hand.
      const [, kind, start] = this.part.options.find(([name]) => name === option) as Option;
      const now = kind === 'number' ? Number(value || start || 0) : value;
      if (option in live) (live as unknown as Record<string, unknown>)[option] = now;
      if (asleep.hasAttribute(option)) live.setAttribute(option, asleep.getAttribute(option) ?? '');
      else if (kind !== 'number' && typeof value !== 'boolean') live.removeAttribute(option);
    }
    this.redraw();
  }

  get code(): string {
    if (this.part.call) {
      const lines = this.part.options.flatMap(([option, kind, start]) => {
        const value = this.values.get(option);
        if (option === 'action' || value === '' || value === start) return [];
        return [`  ${option}: ${kind === 'number' ? value : JSON.stringify(value)},`];
      });
      const call = `toast({\n${lines.join('\n')}\n});`;
      return this.react ? `import { toast } from "dezuno-design-system/react";\n\n${call}` : `Dezuno.${call}`;
    }
    const plain = this.model.innerHTML.replaceAll('=""', '');
    return this.react ? toReact(plain) : plain;
  }

  private control([option, kind, start]: Option, w: Words): TemplateResult {
    const value = this.values.get(option) ?? start;
    const on = (event: Event): void => {
      event.stopPropagation();
      const field = event.currentTarget as HTMLElement & { value: string | number; checked: boolean };
      this.set(option, kind === 'yes' ? field.checked : String(field.value));
    };
    if (kind === 'yes') return html`<dz-switch label=${option} .checked=${value === true} @change=${on}></dz-switch>`;
    if (kind === 'number') return html`<dz-stepper aria-label=${option} max="1000000" .value=${Number(value) || 0} @change=${on}></dz-stepper>`;
    if (kind === 'text') return html`<dz-input aria-label=${option} size="small" .value=${String(value)} @input=${on}></dz-input>`;
    return html`<dz-select aria-label=${option} size="small" .value=${String(value)} @change=${on}>${kind.split('|').map((choice) => html`<dz-option value=${choice}>${choice || w.try.empty}</dz-option>`)}</dz-select>`;
  }

  draw(w: Words, copy: TemplateResult): TemplateResult {
    const { part } = this;
    const side = this.language === 'ar' ? 2 : 1;
    const shown = part.options.filter(([name]) => !leftOut[part.name]?.includes(name));
    const list = (head: string, lines: string[][] | undefined): TemplateResult | typeof nothing =>
      lines?.length ? html`<h3>${head}</h3><dl>${lines.map((line) => html`<div><dt><code dir="ltr">${line[0]}</code></dt><dd>${line[side]}</dd></div>`)}</dl>` : nothing;
    return html`
      <p class="try-what">${part[this.language]}</p>
      <div class="try">
        <div class="try-seen">
          <div class="panel try-show">
            ${part.call ? html`<dz-button variant="secondary" @click=${this.say}>${w.try.show}</dz-button>` : nothing}
            ${part.name === 'dialog' ? html`<dz-button variant="secondary" @click=${() => (this.live as DzDialog).show()}>${w.try.show}</dz-button>` : nothing}
            ${this.stage}
          </div>
          <div class="try-code">
            <div class="try-tools"><dz-segmented label=${w.code} .value=${this.react ? 'react' : 'html'} @change=${(event: Event) => {
              this.react = (event.target as HTMLInputElement).value === 'react';
              this.redraw();
            }}><dz-segment value="html">HTML</dz-segment><dz-segment value="react">React</dz-segment></dz-segmented>${copy}</div>
            <div class="code" dir="ltr" tabindex="0" role="group" aria-label=${w.code}><pre><code>${this.code}</code></pre></div>
          </div>
        </div>
        <div class="try-options">
          ${shown.length ? html`<h3>${w.try.options}</h3>${shown.map((option) => html`<div class="try-option"><div><code dir="ltr">${option[0]}</code><span>${option[side + 2]}</span></div>${this.control(option, w)}</div>`)}` : nothing}
          ${(part.inside ?? []).map(([tag, options]) => list(`<${tag}>`, options.map(([name, , , en, ar]) => [name, en, ar])))}
          ${list(w.try.slots, part.slots)} ${list(w.try.events, part.events)}
        </div>
      </div>
    `;
  }

  private readonly say = (): void => {
    const options = Object.fromEntries([...this.values].filter(([, value]) => value !== '')) as unknown as ToastOptions;
    toast({ ...options, duration: Number(options.duration ?? 5000) });
  };
}
