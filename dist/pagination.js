var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-pagination>: the pages of a long list. It shows the first, the last and those around the open one.
import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { sign } from './icons.js';
import { languageOf, say } from './words.js';
export class DzPagination extends LitElement {
    constructor() {
        super(...arguments);
        this.page = 1;
        this.pages = 1;
        this.label = '';
    }
    /** 0 stands for a gap. There are always the same number of places, so nothing jumps. */
    get places() {
        const last = Math.max(1, Math.round(this.pages) || 1);
        if (last <= 7)
            return Array.from({ length: last }, (_, index) => index + 1);
        if (this.page <= 4)
            return [1, 2, 3, 4, 5, 0, last];
        if (this.page >= last - 3)
            return [1, 0, last - 4, last - 3, last - 2, last - 1, last];
        return [1, 0, this.page - 1, this.page, this.page + 1, 0, last];
    }
    go(page) {
        if (page === this.page || page < 1 || page > this.pages)
            return;
        this.page = page;
        this.dispatchEvent(new Event('change', { bubbles: true }));
    }
    render() {
        const number = new Intl.NumberFormat(languageOf(this));
        return html `<nav aria-label=${this.label || say(this, 'pages')} part="nav">
      <button type="button" class="turn before" aria-label=${say(this, 'previous')} ?disabled=${this.page <= 1} @click=${() => this.go(this.page - 1)}>${sign('down')}</button>
      ${this.places.map((page) => page
            ? html `<button type="button" class="page" aria-label="${say(this, 'page')} ${number.format(page)}" aria-current=${page === this.page ? 'page' : 'false'} @click=${() => this.go(page)}>${number.format(page)}</button>`
            : html `<span class="gap" aria-hidden="true"></span>`)}
      <button type="button" class="turn after" aria-label=${say(this, 'next')} ?disabled=${this.page >= this.pages} @click=${() => this.go(this.page + 1)}>${sign('down')}</button>
    </nav>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: block;
        inline-size: fit-content;
      }

      nav {
        display: flex;
        align-items: center;
        gap: 0.25rem;
      }

      button,
      .gap {
        display: grid;
        place-items: center;
        flex: 0 1 auto;
        inline-size: 2.5rem;
        min-inline-size: 1.5rem;
        block-size: 2.5rem;
      }

      button {
        padding: 0 0.25rem;
        border: 0;
        border-radius: var(--dz-radius-medium);
        background: none;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        transition: background-color var(--dz-motion-duration-fast), color var(--dz-motion-duration-fast);
      }

      @media (hover: hover) {
        button:hover:enabled {
          background-color: var(--dz-color-bg-neutral-hover);
        }
      }

      button[aria-current='page'] {
        background-color: var(--dz-color-bg-brand) !important;
        color: var(--dz-color-text-on-brand);
      }

      /* The pages that are left out: three points. */
      .gap::before {
        content: '';
        inline-size: 0.1875rem;
        block-size: 0.1875rem;
        border-radius: 50%;
        background-color: var(--dz-color-text-muted);
        box-shadow: 0.3125rem 0 var(--dz-color-text-muted), -0.3125rem 0 var(--dz-color-text-muted);
      }

      .turn .sign {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      .before .sign,
      :host(:dir(rtl)) .after .sign {
        rotate: 90deg;
      }

      .after .sign,
      :host(:dir(rtl)) .before .sign {
        rotate: -90deg;
      }

      button:disabled {
        color: var(--dz-color-text-disabled);
        cursor: not-allowed;
      }
    `,
    ]; }
}
__decorate([
    property({ type: Number })
], DzPagination.prototype, "page", void 0);
__decorate([
    property({ type: Number })
], DzPagination.prototype, "pages", void 0);
__decorate([
    property()
], DzPagination.prototype, "label", void 0);
define('dz-pagination', DzPagination);
