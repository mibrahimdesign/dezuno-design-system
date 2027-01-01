var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-rating>: a score people give, or one that is shown.
import { css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { Field, fieldStyles } from './field.js';
import { languageOf } from './words.js';
const star = 'M12 3.2l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 3 1.1-6.1L3.2 9.6l6.1-.8z';
export class DzRating extends Field {
    constructor() {
        super(...arguments);
        this.value = 0;
        this.max = 5;
        /** Only shows the score, also parts of a star. */
        this.readonly = false;
    }
    formValue() {
        return this.value ? String(this.value) : null;
    }
    startAgain() {
        this.value = Number(this.getAttribute('value') ?? 0);
    }
    get count() {
        return Math.min(10, Math.max(1, Math.round(this.max) || 5));
    }
    give(event) {
        this.value = Number(event.target.value);
        this.answered();
        this.pass(event);
    }
    updated() {
        this.tellForm();
        this.renderRoot.querySelectorAll('.star-box').forEach((box, index) => {
            box.style.setProperty('--full', `${Math.min(1, Math.max(0, this.value - index)) * 100}%`);
        });
    }
    draw() {
        return html `<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${star} /></svg>`;
    }
    render() {
        const steps = Array.from({ length: this.count }, (_, index) => index + 1);
        const number = new Intl.NumberFormat(languageOf(this));
        const score = `${number.format(this.value)} / ${number.format(this.count)}`;
        const stars = steps.map((step) => {
            const drawing = html `${this.draw()}<span class="full">${this.draw()}</span>`;
            if (this.readonly)
                return html `<span class="star-box">${drawing}</span>`;
            return html `<label class="star-box">
        <input type="radio" name="score" value=${step} .checked=${this.value === step} ?required=${this.required} ?disabled=${this.off} @change=${this.give} />
        ${drawing}<span class="unseen">${number.format(step)}</span>
      </label>`;
        });
        if (this.readonly)
            return html `<span class="row" role="img" aria-label=${[this.label, score].filter(Boolean).join(', ')}>${stars}</span>`;
        return html `
      <fieldset aria-describedby="note">
        <legend class=${this.label ? 'label' : 'unseen'}>${this.label || score}${this.label && this.required ? html `<span class="star" aria-hidden="true">*</span>` : nothing}</legend>
        <div class="row">${stars}</div>
      </fieldset>
      ${this.drawNote()}
    `;
    }
    static { this.styles = [
        base,
        fieldStyles,
        css `
      :host {
        inline-size: fit-content;
      }

      fieldset {
        margin: 0;
        padding: 0;
        border: 0;
      }

      .row {
        display: inline-flex;
      }

      .star-box {
        --full: 0%;
        position: relative;
        display: inline-flex;
        padding-inline-end: 0.125rem;
        color: var(--dz-color-bg-neutral-active);
        cursor: pointer;
      }

      :host([readonly]) .star-box {
        cursor: inherit;
      }

      svg {
        inline-size: 1.625rem;
        block-size: 1.625rem;
        fill: currentColor;
        stroke: currentColor;
        stroke-width: 1.5;
        stroke-linejoin: round;
        transition: scale var(--dz-motion-duration-normal) var(--dz-motion-easing-lively);
      }

      :host([readonly]) svg {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      .full {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        inline-size: var(--full);
        overflow: hidden;
        color: var(--dz-chart-2);
      }

      input {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: inherit;
      }

      .star-box:has(:focus-visible) {
        border-radius: 0.375rem;
        outline: 0.125rem solid var(--dz-color-border-focus);
      }

      .star-box:has(:checked) svg {
        scale: 1.12;
      }

      :host(:disabled) .row {
        opacity: 0.5;
      }

      /* The stars up to the mouse light up. */
      @media (hover: hover) {
        :host(:not([readonly], :disabled)) .row:hover .star-box {
          color: var(--dz-chart-2);
        }

        :host(:not([readonly], :disabled)) .row:hover .star-box:hover ~ .star-box {
          color: var(--dz-color-bg-neutral-active);
        }

        :host(:not([readonly], :disabled)) .row:hover .full {
          visibility: hidden;
        }
      }
    `,
    ]; }
}
__decorate([
    property({ type: Number })
], DzRating.prototype, "value", void 0);
__decorate([
    property({ type: Number })
], DzRating.prototype, "max", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], DzRating.prototype, "readonly", void 0);
define('dz-rating', DzRating);
