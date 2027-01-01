var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-number>: a number whose digits roll to the new value.
import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import { base, oneOf } from './base.js';
import { define } from './define.js';
import { languageOf } from './words.js';
const formats = ['number', 'money', 'percent', 'short'];
/** A percent is written as people say it: 12 is 12%. */
export function numberText(element, value, format, currency) {
    const kind = oneOf(formats, format);
    const fraction = Number.isInteger(value) ? 0 : 1;
    const options = kind === 'money'
        ? { style: 'currency', currency: /^[A-Za-z]{3}$/.test(currency) ? currency : 'EGP', maximumFractionDigits: fraction ? 2 : 0, minimumFractionDigits: 0 }
        : kind === 'percent'
            ? { style: 'percent', maximumFractionDigits: fraction }
            : kind === 'short'
                ? { notation: 'compact', maximumFractionDigits: 1 }
                : { maximumFractionDigits: 2 };
    return new Intl.NumberFormat(languageOf(element), options).format(kind === 'percent' ? value / 100 : value);
}
const western = '0123456789';
const arabic = '٠١٢٣٤٥٦٧٨٩';
export class DzNumber extends LitElement {
    constructor() {
        super(...arguments);
        this.value = 0;
        this.format = 'number';
        this.currency = 'EGP';
    }
    updated(_changed) {
        this.renderRoot.querySelectorAll('.wheel').forEach((wheel) => wheel.style.setProperty('--digit', wheel.dataset['digit'] ?? '0'));
    }
    render() {
        const text = numberText(this, this.value, this.format, this.currency);
        // Counted from the end, so that the ones stay the ones when a digit is added.
        const draw = (letter) => {
            const row = western.includes(letter) ? western : arabic.includes(letter) ? arabic : '';
            return row ? html `<span class="digit"><span class="wheel" data-digit=${row.indexOf(letter)}>${[...row].map((digit) => html `<span>${digit}</span>`)}</span></span>` : html `<span>${letter}</span>`;
        };
        // The digits of a number run from left to right, also in Arabic. The currency stands where the language puts it.
        const signs = text
            .replace(/[\u200e\u200f\u061c]/g, '')
            .split(/([0-9\u0660-\u0669](?:.*[0-9\u0660-\u0669])?[%\u066a]?|\s)/)
            .filter(Boolean)
            .map((run) => (/^[0-9\u0660-\u0669]/.test(run) ? html `<span class="run">${[...run].map(draw)}</span>` : html `<span dir="auto">${run}</span>`));
        return html `<span class="unseen">${text}</span><span class="shown" aria-hidden="true">${signs}</span>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        position: relative;
        display: inline-block;
        font-variant-numeric: tabular-nums;
        color: inherit;
      }

      .shown {
        display: inline-flex;
        line-height: 1.3;
        white-space: pre;
      }

      .run {
        display: inline-flex;
        direction: ltr;
      }

      .digit {
        block-size: 1.3em;
        overflow: hidden;
      }

      .wheel {
        --digit: 0;
        display: grid;
        translate: 0 calc(var(--digit) * -1.3em);
        transition: translate var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      .wheel > span {
        block-size: 1.3em;
        text-align: center;
      }
    `,
    ]; }
}
__decorate([
    property({ type: Number })
], DzNumber.prototype, "value", void 0);
__decorate([
    property()
], DzNumber.prototype, "format", void 0);
__decorate([
    property()
], DzNumber.prototype, "currency", void 0);
define('dz-number', DzNumber);
