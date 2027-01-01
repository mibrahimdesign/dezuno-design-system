var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-stepper>: a small number with less and more, such as how many of a product.
import { css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { base, bowl } from './base.js';
import { define } from './define.js';
import { Field, fieldStyles } from './field.js';
import { sign } from './icons.js';
export class DzStepper extends Field {
    constructor() {
        super(...arguments);
        this.value = 0;
        this.min = 0;
        this.max = 99;
        this.step = 1;
    }
    formValue() {
        return String(this.value);
    }
    updated(changed) {
        super.updated(changed);
        // The field is as wide as its number.
        this.control?.style.setProperty('--digits', String(Math.max(String(this.value).length, 2)));
    }
    startAgain() {
        this.value = Number(this.getAttribute('value') ?? 0);
    }
    set(value) {
        const next = Math.min(this.max, Math.max(this.min, Number.isFinite(value) ? Number(value.toFixed(6)) : this.min));
        if (next === this.value) {
            this.requestUpdate();
            return;
        }
        this.value = next;
        this.answered();
        this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        this.dispatchEvent(new Event('change', { bubbles: true }));
    }
    keepFocus(event) {
        if (event.target.closest('button'))
            event.preventDefault();
    }
    key(event) {
        const step = event.key === 'ArrowUp' ? 1 : event.key === 'ArrowDown' ? -1 : 0;
        if (!step || this.off)
            return;
        event.preventDefault();
        this.set(this.value + step * this.step);
    }
    render() {
        const less = this.value - this.step;
        const more = this.value + this.step;
        // The two buttons are for the mouse and the finger. The keyboard and the screen reader have the field itself,
        // so a press on a button leaves the focus where it is.
        return html `
      ${this.drawLabel('field')}
      <div class="box medium ${this.wrong ? 'is-wrong' : ''}" part="box" @mousedown=${this.keepFocus}>
        <button type="button" class="less" tabindex="-1" aria-hidden="true" ?disabled=${this.off || less < this.min} @click=${() => this.set(less)}>${sign('minus')}</button>
        <input
          id="field"
          part="field"
          inputmode="decimal"
          role="spinbutton"
          .value=${live(String(this.value))}
          ?disabled=${this.off}
          aria-valuenow=${this.value}
          aria-valuemin=${this.min}
          aria-valuemax=${this.max}
          aria-invalid=${this.wrong ? 'true' : nothing}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @input=${(event) => event.stopPropagation()}
          @change=${(event) => this.set(Number.parseFloat(event.target.value))}
          @keydown=${this.key}
        />
        <button type="button" class="more bowl" tabindex="-1" aria-hidden="true" ?disabled=${this.off || more > this.max} @click=${() => this.set(more)}>${sign('minus')}${sign('minus')}</button>
      </div>
      ${this.drawNote()}
    `;
    }
    static { this.styles = [
        base,
        bowl,
        fieldStyles,
        css `
      :host {
        inline-size: fit-content;
      }

      .box {
        gap: 0;
        padding-inline: 0.1875rem;
      }

      .box input {
        --digits: 2;
        flex: none;
        inline-size: calc(var(--digits) * 1ch + 1.75rem);
        text-align: center;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }

      button {
        --tall: calc(var(--height) - 0.5rem);
        display: grid;
        place-items: center;
        inline-size: var(--tall);
        block-size: var(--tall);
        padding: 0;
        border: 0;
        background-color: var(--dz-color-bg-neutral-hover);
        cursor: pointer;
        touch-action: manipulation;
        transition: background-color var(--dz-motion-duration-fast);
      }

      /* The two sides of it look outwards. */
      .less {
        border-start-start-radius: calc(var(--tall) / 2);
        border-end-start-radius: calc(var(--tall) / 2);
        border-start-end-radius: 0.375rem;
        border-end-end-radius: 0.375rem;
      }

      button .sign {
        grid-area: 1 / 1;
        inline-size: 1.125rem;
        block-size: 1.125rem;
        transition: scale var(--dz-motion-duration-normal) var(--dz-motion-easing-lively);
      }

      .more .sign + .sign {
        rotate: 90deg;
      }

      button:active:enabled .sign {
        scale: 0.7;
      }

      button:disabled {
        color: var(--dz-color-text-disabled);
        cursor: not-allowed;
      }

      @media (hover: hover) {
        button:hover:enabled {
          background-color: var(--dz-color-bg-neutral-active);
        }
      }
    `,
    ]; }
}
__decorate([
    property({ type: Number })
], DzStepper.prototype, "value", void 0);
__decorate([
    property({ type: Number })
], DzStepper.prototype, "min", void 0);
__decorate([
    property({ type: Number })
], DzStepper.prototype, "max", void 0);
__decorate([
    property({ type: Number })
], DzStepper.prototype, "step", void 0);
define('dz-stepper', DzStepper);
