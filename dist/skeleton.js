var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-skeleton>: keeps the place of what is still loading.
import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import { base, oneOf } from './base.js';
import { define } from './define.js';
import { say } from './words.js';
const shapes = ['text', 'list', 'card'];
export class DzSkeleton extends LitElement {
    constructor() {
        super(...arguments);
        this.shape = 'text';
        /** How many lines of text. */
        this.lines = 3;
    }
    render() {
        const shape = oneOf(shapes, this.shape);
        const lines = Array.from({ length: Math.min(12, Math.max(1, Math.round(this.lines) || 3)) }, () => html `<span class="line"></span>`);
        return html `<div class="place ${shape}" role="status" part="place">
      <span class="unseen">${say(this, 'loading')}</span>
      ${shape === 'text' ? lines : shape === 'list' ? Array.from({ length: 3 }, () => html `<span class="person"><span class="face"></span><span class="words"><span class="line"></span><span class="line"></span></span></span>`) : html `<span class="picture"></span><span class="line"></span><span class="line"></span>`}
    </div>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: block;
      }

      .place,
      .words {
        display: grid;
        flex: 1;
        gap: 0.75rem;
      }

      .list {
        gap: 1.25rem;
      }

      .words {
        gap: 0.5rem;
      }

      .person {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      /* One light passes through all pieces. */
      .line,
      .face,
      .picture {
        background-color: var(--dz-color-bg-neutral-active);
        background-image: linear-gradient(100deg, transparent 35%, color-mix(in oklab, var(--dz-color-bg-brand) 22%, var(--dz-color-bg-default)) 50%, transparent 65%);
        background-size: 200% 100%;
        background-attachment: fixed;
        animation: sweep 2s linear infinite;
      }

      .line {
        block-size: 0.875rem;
        border-radius: var(--dz-radius-full);
      }

      .line:last-child {
        inline-size: 62%;
      }

      .face {
        flex: none;
        inline-size: 2.75rem;
        block-size: 2.75rem;
        border-radius: 50%;
      }

      .card {
        padding: 1rem;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
      }

      .picture {
        aspect-ratio: 16 / 9;
        border-radius: var(--dz-radius-large);
      }

      @keyframes sweep {
        from {
          background-position: 150% 0;
        }

        to {
          background-position: -50% 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .line,
        .face,
        .picture {
          animation: none;
          background-image: none;
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzSkeleton.prototype, "shape", void 0);
__decorate([
    property({ type: Number })
], DzSkeleton.prototype, "lines", void 0);
define('dz-skeleton', DzSkeleton);
