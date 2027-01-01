var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-breadcrumb>: where a page stands in the site. It holds plain links, and the last one is the page itself.
import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { say } from './words.js';
export class DzBreadcrumb extends LitElement {
    constructor() {
        super(...arguments);
        this.label = '';
    }
    mark() {
        const links = [...this.children];
        links.forEach((link, index) => {
            if (index === links.length - 1)
                link.setAttribute('aria-current', 'page');
            else
                link.removeAttribute('aria-current');
        });
    }
    render() {
        return html `<nav aria-label=${this.label || say(this, 'path')} part="nav"><slot @slotchange=${this.mark}></slot></nav>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: block;
      }

      nav {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        font-size: 0.9375rem;
        line-height: 1.5;
      }

      ::slotted(*) {
        display: inline-flex;
        align-items: center;
        min-block-size: 2rem;
        color: var(--dz-color-text-muted) !important;
        text-decoration: none !important;
        text-underline-offset: 0.25rem;
      }

      ::slotted(:not(:last-child))::after {
        content: "";
        inline-size: 0.3125rem;
        block-size: 0.5rem;
        margin-inline: 0.625rem;
        border-start-end-radius: 0.25rem;
        border-end-end-radius: 0.25rem;
        background-color: var(--dz-color-border-strong);
      }

      ::slotted(:last-child) {
        font-weight: 500;
        color: var(--dz-color-text-default) !important;
      }

      @media (hover: hover) {
        ::slotted(:hover:not(:last-child)) {
          color: var(--dz-color-text-brand) !important;
          text-decoration: underline !important;
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzBreadcrumb.prototype, "label", void 0);
define('dz-breadcrumb', DzBreadcrumb);
