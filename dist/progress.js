var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-progress>: how far something is, or that it is still going.
import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { numberText } from './number.js';
export class DzProgress extends LitElement {
    constructor() {
        super(...arguments);
        this.value = 0;
        this.label = '';
        /** Nobody knows how long it takes. */
        this.indeterminate = false;
    }
    get percent() {
        return Math.min(100, Math.max(0, this.value || 0));
    }
    updated() {
        this.renderRoot.querySelector('.line')?.style.setProperty('--part', `${this.percent}%`);
    }
    render() {
        return html `
      ${this.label
            ? html `<div class="head"><span id="name">${this.label}</span>${this.indeterminate ? nothing : html `<span class="value" aria-hidden="true">${numberText(this, Math.round(this.percent), 'percent', '')}</span>`}</div>`
            : nothing}
      <div
        class="line ${this.indeterminate ? 'going' : ''}"
        part="line"
        role="progressbar"
        aria-labelledby=${this.label ? 'name' : nothing}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate ? nothing : this.percent}
      ><span class="done"></span></div>
    `;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: block;
      }

      .head {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        margin-block-end: 0.5rem;
        font-size: 0.875rem;
        font-weight: 600;
      }

      .value {
        font-variant-numeric: tabular-nums;
      }

      .line {
        --part: 0%;
        position: relative;
        block-size: 0.5rem;
        overflow: hidden;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-bg-neutral-active);
      }

      .done {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        inline-size: var(--part);
        border-radius: inherit;
        background-color: var(--dz-color-bg-brand);
        transition: inline-size var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      .going .done {
        inline-size: 34%;
        animation: go 1.5s ease-in-out infinite;
      }

      @keyframes go {
        from {
          inset-inline-start: -36%;
        }

        to {
          inset-inline-start: 102%;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .going .done {
          animation-duration: 6s;
        }
      }

      @media (forced-colors: active) {
        .line {
          border: 0.0625rem solid;
        }

        .done {
          background-color: Highlight;
        }
      }
    `,
    ]; }
}
__decorate([
    property({ type: Number })
], DzProgress.prototype, "value", void 0);
__decorate([
    property()
], DzProgress.prototype, "label", void 0);
__decorate([
    property({ type: Boolean })
], DzProgress.prototype, "indeterminate", void 0);
define('dz-progress', DzProgress);
