var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-ring>: how much of a goal is reached, with room for a number or a picture inside.
import { LitElement, css, html, nothing, svg } from 'lit';
import { property } from 'lit/decorators.js';
import { base, oneOf } from './base.js';
import { define } from './define.js';
const toneNames = ['brand', 'success', 'warning', 'danger', 'info', 'quiet'];
const sizes = ['medium', 'small', 'large'];
export class DzRing extends LitElement {
    constructor() {
        super(...arguments);
        this.value = 0;
        this.max = 100;
        this.label = '';
        this.tone = 'brand';
        this.size = 'medium';
    }
    get share() {
        return this.max > 0 ? Math.min(1, Math.max(0, this.value / this.max)) : 0;
    }
    updated() {
        this.renderRoot.querySelector('.ring')?.style.setProperty('--part', String(this.share));
    }
    render() {
        return html `<div
      class="ring ${oneOf(toneNames, this.tone)} ${oneOf(sizes, this.size)} ${this.share === 0 ? 'is-empty' : ''}"
      part="ring"
      role=${this.label ? 'meter' : nothing}
      aria-label=${this.label || nothing}
      aria-valuenow=${this.label ? this.value : nothing}
      aria-valuemin=${this.label ? 0 : nothing}
      aria-valuemax=${this.label ? this.max : nothing}
    >
      <svg aria-hidden="true">${svg `<circle cx="50%" cy="50%" /><circle class="done" cx="50%" cy="50%" pathLength="1" />`}</svg>
      <span class="inside"><slot></slot></span>
    </div>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      .ring {
        --part: 0;
        --line: 0.3125rem;
        position: relative;
        display: grid;
        place-items: center;
        inline-size: var(--box);
        block-size: var(--box);
      }

      .small {
        --box: 3rem;
        --letters: 0.75rem;
      }

      .medium {
        --box: 5rem;
        --letters: 1.125rem;
      }

      .large {
        --box: 7rem;
        --letters: 1.5rem;
      }

      .brand {
        --fill: var(--dz-color-bg-brand);
      }

      .success {
        --fill: var(--dz-color-text-success);
      }

      .warning {
        --fill: var(--dz-chart-2);
      }

      .danger {
        --fill: var(--dz-color-bg-danger-strong);
      }

      .info {
        --fill: var(--dz-chart-3);
      }

      .quiet {
        --fill: var(--dz-color-border-strong);
      }

      svg {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        overflow: visible;
        rotate: -90deg;
      }

      :host(:dir(rtl)) svg {
        scale: 1 -1;
      }

      /* The line keeps its thickness at every size. */
      circle {
        r: calc(50% - var(--line) / 2);
        fill: none;
        stroke: var(--dz-color-bg-neutral-active);
        stroke-width: var(--line);
      }

      .done {
        stroke: var(--fill);
        stroke-dasharray: var(--part) 1;
        stroke-linecap: round;
        transition: stroke-dasharray var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      .is-empty .done {
        visibility: hidden;
      }

      .inside {
        font-size: var(--letters);
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }

      @media (forced-colors: active) {
        .done {
          stroke: Highlight;
        }
      }
    `,
    ]; }
}
__decorate([
    property({ type: Number })
], DzRing.prototype, "value", void 0);
__decorate([
    property({ type: Number })
], DzRing.prototype, "max", void 0);
__decorate([
    property()
], DzRing.prototype, "label", void 0);
__decorate([
    property()
], DzRing.prototype, "tone", void 0);
__decorate([
    property()
], DzRing.prototype, "size", void 0);
define('dz-ring', DzRing);
