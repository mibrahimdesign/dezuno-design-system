var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-stat-card>: one number that matters, where it stood before, and its way there. The end of the line is the bowl of the mark.
import { LitElement, css, html, nothing, svg } from 'lit';
import { property, state } from 'lit/decorators.js';
import { base, bowl, oneOf, tones } from './base.js';
import { define } from './define.js';
import { sign } from './icons.js';
import './number.js';
import { numberText } from './number.js';
import { say } from './words.js';
const formats = { number: 'number', compact: 'short', percent: 'percent', currency: 'money' };
export class DzStatCard extends LitElement {
    constructor() {
        super(...arguments);
        this.heading = '';
        this.value = 0;
        /** The value before. The change in percent is worked out from it. */
        this.was = 0;
        /** Beside the change, such as "since last month". */
        this.text = '';
        this.format = 'number';
        this.currency = 'EGP';
        /** The way there, with commas: "4, 6, 5, 9". */
        this.values = '';
        /** What is good news: more, or less, as with complaints. */
        this.good = 'up';
        this.hasIcon = false;
    }
    /** The numbers in a box of 100 by 40. They run from left to right in Arabic too. */
    get points() {
        const list = this.values.split(/[\s,]+/).filter(Boolean).map(Number).filter(Number.isFinite);
        if (list.length < 2)
            return [];
        const low = Math.min(...list);
        const room = Math.max(...list) - low || 1;
        const round = (value) => Math.round(value * 100) / 100;
        return list.map((value, index) => ({ x: round((index / (list.length - 1)) * 100), y: round(36 - ((value - low) / room) * 32) }));
    }
    /** A soft line that never swings above or below its numbers. */
    drawWay() {
        const { points } = this;
        if (!points.length)
            return nothing;
        const line = points
            .map(({ x, y }, index) => {
            const before = points[index - 1];
            if (!before)
                return `M${x} ${y}`;
            const middle = (before.x + x) / 2;
            return `C${middle} ${before.y} ${middle} ${y} ${x} ${y}`;
        })
            .join('');
        return html `<div class="way" part="chart" aria-hidden="true">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none">${svg `<path class="ground" d="${line}L100 40L0 40Z" /><path class="line" d=${line} />`}</svg>
      <span class="end"></span>
    </div>`;
    }
    drawChange() {
        if (!this.was)
            return nothing;
        const change = ((this.value - this.was) / Math.abs(this.was)) * 100;
        const up = change > 0;
        const tone = Math.abs(change) < 0.05 ? 'neutral' : up === (oneOf(['up', 'down'], this.good) === 'up') ? 'success' : 'danger';
        return html `<span class="change ${tone}" part="change">${tone === 'neutral' ? nothing : html `<span class="unseen">${say(this, up ? 'up' : 'down')}</span>${sign(up ? 'rise' : 'fall')}`}${numberText(this, Math.round(Math.abs(change) * 10) / 10, 'percent', '')}</span>`;
    }
    updated() {
        const end = this.points.at(-1);
        if (end)
            this.renderRoot.querySelector('.end')?.style.setProperty('top', `${(end.y / 40) * 100}%`);
    }
    render() {
        return html `<div class="card" part="card">
      <div class="top">
        <span class="bowl" part="icon" ?hidden=${!this.hasIcon}><slot name="icon" @slotchange=${(event) => (this.hasIcon = event.target.assignedNodes().length > 0)}></slot></span>
        <span part="heading">${this.heading}</span>
      </div>
      <div class="value" part="value"><dz-number .value=${this.value} .format=${formats[this.format] ?? 'number'} .currency=${this.currency}></dz-number></div>
      ${this.was || this.text ? html `<div class="under">${this.drawChange()}${this.text ? html `<span part="text">${this.text}</span>` : nothing}</div>` : nothing}
      ${this.drawWay()}
    </div>`;
    }
    static { this.styles = [
        base,
        bowl,
        tones,
        css `
      :host {
        display: block;
      }

      [hidden] {
        display: none !important;
      }

      .card {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        block-size: 100%;
        padding: 1.25rem;
        overflow: hidden;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
        background-color: var(--dz-color-bg-default);
      }

      .top {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--dz-color-text-muted);
        font-weight: 500;
      }

      .bowl {
        --tall: 2.25rem;
        background-color: var(--dz-color-bg-brand-soft);
        color: var(--dz-color-text-brand);
      }

      ::slotted(*) {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      .value {
        font-size: 1.875rem;
        font-weight: 700;
        line-height: 1.1;
        letter-spacing: -0.02em;
      }

      .under {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem 0.5rem;
        min-block-size: 1.5rem;
        color: var(--dz-color-text-muted);
        font-size: 0.875rem;
      }

      .change {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.125rem 0.5rem 0.125rem 0.375rem;
        border-radius: var(--dz-radius-full);
        background-color: var(--soft);
        color: var(--ink);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }

      .sign {
        inline-size: 1rem;
        block-size: 1rem;
      }

      /* The line, and its end. */
      .way {
        position: relative;
        block-size: 4.5rem;
        margin-block-start: auto;
        direction: ltr;
      }

      .way svg {
        display: block;
        inline-size: 100%;
        block-size: 100%;
        overflow: visible;
        animation: open calc(var(--dz-motion-duration-slow) * 2) var(--dz-motion-easing-standard);
      }

      .ground {
        fill: var(--dz-color-bg-brand);
        opacity: 0.13;
      }

      .line {
        fill: none;
        stroke: var(--dz-color-bg-brand);
        stroke-width: 0.1875rem;
        stroke-linecap: round;
        stroke-linejoin: round;
        vector-effect: non-scaling-stroke;
      }

      .end {
        position: absolute;
        left: 100%;
        inline-size: 0.875rem;
        block-size: 0.875rem;
        border: 0.1875rem solid var(--dz-color-bg-default);
        border-radius: 0.1875rem var(--dz-radius-full) var(--dz-radius-full) 0.1875rem;
        background-color: var(--dz-color-bg-brand);
        translate: -50% -50%;
      }

      @keyframes open {
        from {
          clip-path: inset(-20% 100% -20% 0);
        }

        to {
          clip-path: inset(-20% 0 -20% 0);
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzStatCard.prototype, "heading", void 0);
__decorate([
    property({ type: Number })
], DzStatCard.prototype, "value", void 0);
__decorate([
    property({ type: Number })
], DzStatCard.prototype, "was", void 0);
__decorate([
    property()
], DzStatCard.prototype, "text", void 0);
__decorate([
    property()
], DzStatCard.prototype, "format", void 0);
__decorate([
    property()
], DzStatCard.prototype, "currency", void 0);
__decorate([
    property()
], DzStatCard.prototype, "values", void 0);
__decorate([
    property()
], DzStatCard.prototype, "good", void 0);
__decorate([
    state()
], DzStatCard.prototype, "hasIcon", void 0);
define('dz-stat-card', DzStatCard);
