var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-badge>: a short state or count beside something.
import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import { base, oneOf, tones } from './base.js';
import { define } from './define.js';
const variants = ['neutral', 'primary', 'info', 'success', 'warning', 'error'];
const looks = ['light', 'solid'];
export class DzBadge extends LitElement {
    constructor() {
        super(...arguments);
        this.variant = 'neutral';
        this.look = 'light';
    }
    render() {
        return html `<span class="badge ${oneOf(variants, this.variant)} ${oneOf(looks, this.look)}" part="badge"><slot></slot></span>`;
    }
    static { this.styles = [
        base,
        tones,
        css `
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        min-block-size: 1.625rem;
        padding-inline: 0.625rem;
        border-radius: var(--dz-radius-full);
        background-color: var(--soft);
        color: var(--ink);
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.3;
        font-variant-numeric: tabular-nums;
      }

      .primary {
        --soft: var(--dz-color-bg-brand-soft);
        --ink: var(--dz-color-text-brand);
        --fill: var(--dz-color-bg-brand);
        --on: var(--dz-color-text-on-brand);
      }

      .solid {
        background-color: var(--fill);
        color: var(--on);
      }
    `,
    ]; }
}
__decorate([
    property()
], DzBadge.prototype, "variant", void 0);
__decorate([
    property()
], DzBadge.prototype, "look", void 0);
define('dz-badge', DzBadge);
