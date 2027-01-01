var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-spinner>: something is being fetched. Two quarter rings of the mark go around.
import { LitElement, css, html, svg } from 'lit';
import { property } from 'lit/decorators.js';
import { base, oneOf } from './base.js';
import { define } from './define.js';
import { say } from './words.js';
const sizes = ['medium', 'small', 'large'];
export class DzSpinner extends LitElement {
    constructor() {
        super(...arguments);
        this.size = 'medium';
        this.label = '';
    }
    render() {
        return html `<span class="spinner ${oneOf(sizes, this.size)}" role="status" part="spinner">
      <span class="unseen">${this.label || say(this, 'loading')}</span><svg viewBox="-20 -20 40 40" aria-hidden="true">${svg `<path d="M0 -15A15 15 0 0 1 15 0" /><path class="far" d="M0 15A15 15 0 0 1 -15 0" />`}</svg>
    </span>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .spinner {
        display: inline-flex;
        inline-size: var(--box);
        block-size: var(--box);
        color: var(--dz-color-text-brand);
      }

      .small {
        --box: 1.25rem;
      }

      .medium {
        --box: 2rem;
      }

      .large {
        --box: 3.25rem;
      }

      svg {
        inline-size: 100%;
        block-size: 100%;
        fill: none;
        stroke: currentColor;
        stroke-width: 6;
        animation: turn 1s linear infinite;
      }

      .far {
        opacity: 0.45;
      }

      @keyframes turn {
        to {
          rotate: 1turn;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        svg {
          animation: fade 2s ease-in-out infinite;
        }
      }

      @keyframes fade {
        50% {
          opacity: 0.4;
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzSpinner.prototype, "size", void 0);
__decorate([
    property()
], DzSpinner.prototype, "label", void 0);
define('dz-spinner', DzSpinner);
