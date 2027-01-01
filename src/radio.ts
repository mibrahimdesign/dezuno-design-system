// <dz-radio-group> with <dz-radio> inside: one choice, all of them in view.
import { LitElement, css, html, nothing } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { Field, fieldStyles } from './field.js';
import { placeAfter } from './keys.js';
import { say } from './words.js';

export class DzRadio extends LitElement {
  @property({ reflect: true }) value = '';
  @property() help = '';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) checked = false;

  constructor() {
    super();
    this.addEventListener('click', () => this.choose());
    this.addEventListener('keydown', (event) => {
      if (event.key !== ' ') return;
      event.preventDefault();
      this.choose();
    });
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'radio');
  }

  private choose(): void {
    if (!this.disabled) this.dispatchEvent(new CustomEvent('dz-choose', { bubbles: true }));
  }

  protected override updated(): void {
    this.setAttribute('aria-checked', String(this.checked));
    this.toggleAttribute('aria-disabled', false);
    if (this.disabled) this.setAttribute('aria-disabled', 'true');
  }

  protected override render(): TemplateResult {
    return html`<span class="ring" part="mark"></span><span class="text"><slot></slot>${this.help ? html`<span class="help">${this.help}</span>` : nothing}</span>`;
  }

  static override styles = [
    base,
    css`
      :host {
        display: flex;
        align-items: flex-start;
        gap: 0.625rem;
        inline-size: fit-content;
        padding-block: 0.3125rem;
        border-radius: 0.375rem;
        font-size: 1rem;
        line-height: 1.6;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }

      .ring {
        flex: none;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        margin-block: 0.1875rem;
        border: 0.09375rem solid var(--dz-color-border-strong);
        border-radius: 50%;
        background-color: var(--dz-color-bg-default);
        transition: border-width var(--dz-motion-duration-normal) var(--dz-motion-easing-lively), border-color var(--dz-motion-duration-fast);
      }

      :host([checked]) .ring {
        border-width: 0.375rem;
        border-color: var(--dz-color-bg-brand);
      }

      .help {
        display: block;
        font-size: 0.875rem;
        color: var(--dz-color-text-muted);
      }

      :host(:focus-visible) {
        outline: 0.125rem solid var(--dz-color-border-focus);
        outline-offset: 0.125rem;
      }

      :host([disabled]) {
        color: var(--dz-color-text-muted);
        cursor: not-allowed;
      }

      :host([disabled]) .ring {
        opacity: 0.55;
      }

      @media (hover: hover) {
        :host(:hover:not([disabled])) .ring {
          border-color: var(--dz-color-bg-brand);
        }
      }

      @media (forced-colors: active) {
        :host([checked]) .ring {
          border-color: Highlight;
        }
      }
    `,
  ];
}

export class DzRadioGroup extends Field {
  @property() value = '';

  constructor() {
    super();
    this.addEventListener('dz-choose', (event) => this.choose(event.target as DzRadio));
    this.addEventListener('keydown', this.move);
  }

  private get radios(): DzRadio[] {
    return [...this.querySelectorAll<DzRadio>('dz-radio')];
  }

  protected override formValue(): string | null {
    return this.value || null;
  }

  protected override startAgain(): void {
    this.value = this.getAttribute('value') ?? '';
  }

  override focus(options?: FocusOptions): void {
    (this.radios.find((radio) => radio.tabIndex === 0) ?? this.radios[0])?.focus(options);
  }

  private choose(radio: DzRadio): void {
    if (this.off || this.value === radio.value) return;
    this.value = radio.value;
    this.answered();
    this.show();
    this.tellForm();
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private readonly move = (event: KeyboardEvent): void => {
    const open = this.radios.filter((radio) => !radio.disabled);
    const next = open[placeAfter(event, open.indexOf(event.target as DzRadio), open.length, 'both', this)];
    if (!next) return;
    event.preventDefault();
    next.focus();
    this.choose(next);
  };

  /** One radio is on, and only one is reached with Tab. */
  private show(): void {
    const { radios } = this;
    for (const radio of radios) radio.checked = radio.value === this.value;
    const open = radios.filter((radio) => !radio.disabled);
    const first = open.find((radio) => radio.checked) ?? open[0];
    for (const radio of radios) radio.tabIndex = radio === first && !this.off ? 0 : -1;
  }

  protected override updated(changed: PropertyValues): void {
    this.show();
    super.updated(changed);
  }

  protected override tellForm(): void {
    this.internals.setFormValue(this.formValue(), null);
    if (this.error) this.internals.setValidity({ customError: true }, this.error);
    else if (this.required && !this.value) this.internals.setValidity({ valueMissing: true }, say(this, 'choose'));
    else this.internals.setValidity({});
    if (this.validity.valid) this.refusal = '';
  }

  protected override render(): TemplateResult {
    return html`
      <div role="radiogroup" aria-labelledby=${this.label ? 'name' : nothing} aria-describedby="note" aria-required=${this.required ? 'true' : nothing}>
        ${this.label ? html`<div class="label" id="name" part="label">${this.label}${this.required ? html`<span class="star" aria-hidden="true">*</span>` : nothing}</div>` : nothing}
        <div class="list" part="list"><slot @slotchange=${() => this.show()}></slot></div>
      </div>
      ${this.drawNote()}
    `;
  }

  static override styles = [
    base,
    fieldStyles,
    css`
      .label {
        margin-block-end: 0.25rem;
      }

      :host(:disabled) {
        opacity: 0.6;
        pointer-events: none;
      }
    `,
  ];
}

define('dz-radio', DzRadio);
define('dz-radio-group', DzRadioGroup);
