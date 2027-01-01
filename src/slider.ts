// <dz-slider>: a value on a line.
import { css, html, nothing } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { base } from './base.js';
import { define } from './define.js';
import { Field, fieldStyles } from './field.js';
import { stepOf } from './keys.js';
import { languageOf } from './words.js';

export class DzSlider extends Field {
  @property({ type: Number }) value = 0;
  @property({ type: Number }) min = 0;
  @property({ type: Number }) max = 100;
  @property({ type: Number }) step = 1;
  /** Written after the number, such as "%". */
  @property() unit = '';
  /** Writes the value beside the label. */
  @property({ type: Boolean }) shown = false;

  protected override formValue(): string {
    return String(this.value);
  }

  protected override startAgain(): void {
    this.value = Number(this.getAttribute('value') ?? 0);
  }

  private slide(event: Event): void {
    this.value = (event.target as HTMLInputElement).valueAsNumber;
  }

  /** Not every browser turns the left and right keys around in Arabic, so we do. */
  private key(event: KeyboardEvent): void {
    const step = event.key === 'ArrowLeft' || event.key === 'ArrowRight' ? stepOf(event, 'row', this) : 0;
    if (!step) return;
    event.preventDefault();
    const field = event.target as HTMLInputElement;
    const before = field.value;
    if (step > 0) field.stepUp();
    else field.stepDown();
    if (field.value === before) return;
    field.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    field.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private get written(): string {
    return `${new Intl.NumberFormat(languageOf(this)).format(this.value)}${this.unit}`;
  }

  protected override updated(changed: PropertyValues): void {
    super.updated(changed);
    const part = this.max > this.min ? (this.value - this.min) / (this.max - this.min) : 0;
    this.renderRoot.querySelector<HTMLElement>('.line')?.style.setProperty('--part', String(Math.min(1, Math.max(0, part))));
  }

  protected override render(): TemplateResult {
    return html`
      <div class="head">${this.drawLabel('field')}${this.shown ? html`<output class="value" part="value" for="field" aria-hidden="true">${this.written}</output>` : nothing}</div>
      <div class="line" part="line">
        <span class="rail"><span class="done"></span></span><span class="knob" part="knob"></span>
        <input
          id="field"
          type="range"
          min=${this.min}
          max=${this.max}
          step=${this.step}
          .value=${live(String(this.value))}
          ?disabled=${this.off}
          aria-valuetext=${this.unit ? this.written : nothing}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @input=${this.slide}
          @keydown=${this.key}
          @change=${this.pass}
        />
      </div>
      ${this.drawNote()}
    `;
  }

  static override styles = [
    base,
    fieldStyles,
    css`
      .head {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
      }

      .value {
        margin-inline-start: auto;
        font-size: 0.875rem;
        font-weight: 600;
        line-height: 1.6;
        font-variant-numeric: tabular-nums;
      }

      .line {
        --part: 0;
        --knob: 1.375rem;
        --at: calc(var(--part) * (100% - var(--knob)));
        position: relative;
        block-size: 1.75rem;
      }

      .rail,
      .knob {
        position: absolute;
        pointer-events: none;
      }

      .rail {
        inset-block: 0.6875rem;
        inset-inline: 0;
        overflow: hidden;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-bg-neutral-active);
      }

      .done {
        display: block;
        inline-size: calc(var(--at) + var(--knob) / 2);
        block-size: 100%;
        background-color: var(--dz-color-bg-brand);
      }

      .knob {
        inset-block-start: 0.1875rem;
        inset-inline-start: var(--at);
        inline-size: var(--knob);
        block-size: var(--knob);
        border: 0.25rem solid var(--dz-color-bg-brand);
        border-radius: 50%;
        background-color: var(--dz-color-bg-default);
        transition: box-shadow var(--dz-motion-duration-fast), border-width var(--dz-motion-duration-fast);
      }

      input {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        opacity: 0;
        cursor: grab;
        touch-action: pan-y;
      }

      input:active {
        cursor: grabbing;
      }

      .line:is(:has(:active), :has(:focus-visible)) .knob {
        box-shadow: 0 0 0 0.25rem color-mix(in oklab, var(--dz-color-bg-brand) 24%, transparent);
      }

      .line:has(:active) .knob {
        border-width: 0.375rem;
      }

      :host(:disabled) .line {
        opacity: 0.45;
      }

      @media (forced-colors: active) {
        .rail {
          border: 0.0625rem solid ButtonText;
        }

        .done {
          background-color: Highlight;
        }

        .knob {
          border-color: Highlight;
        }
      }
    `,
  ];
}

define('dz-slider', DzSlider);
