var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-card>: what belongs together, with a picture, a title and actions if they are there.
import { LitElement, css, html } from 'lit';
import { property, state } from 'lit/decorators.js';
import { base, oneOf } from './base.js';
import { define } from './define.js';
const looks = ['plain', 'soft', 'outline'];
export class DzCard extends LitElement {
    constructor() {
        super(...arguments);
        this.look = 'plain';
        /** The places that have something in them. */
        this.filled = new Set();
    }
    note(event) {
        const slot = event.target;
        const filled = new Set(this.filled);
        if (slot.assignedNodes().length)
            filled.add(slot.name);
        else
            filled.delete(slot.name);
        this.filled = filled;
    }
    place(name) {
        return html `<div class=${name} part=${name} ?hidden=${!this.filled.has(name)}><slot name=${name} @slotchange=${this.note}></slot></div>`;
    }
    render() {
        return html `<div class="card ${oneOf(looks, this.look)}" part="card">
      ${this.place('media')}
      <div class="body" part="body">
        <div class="head">${this.place('title')}${this.place('subtitle')}</div>
        <slot></slot>
        ${this.place('footer')}
      </div>
    </div>`;
    }
    static { this.styles = [
        base,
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
        block-size: 100%;
        overflow: hidden;
        border: 0.0625rem solid transparent;
        border-radius: var(--dz-radius-2xlarge);
      }

      .outline {
        border-color: var(--dz-color-border-default);
        background-color: var(--dz-color-bg-default);
      }

      .soft {
        background-color: var(--dz-color-bg-subtle);
      }

      .body {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1.25rem;
        line-height: 1.6;
      }

      .plain .body {
        padding-inline: 0;
      }

      .plain .media {
        overflow: hidden;
        border-radius: var(--dz-radius-2xlarge);
      }

      ::slotted(:is([slot='title'], [slot='subtitle'], p)) {
        margin: 0;
      }

      ::slotted([slot='title']) {
        font-size: 1.125rem;
        font-weight: 600;
        line-height: 1.4;
      }

      ::slotted([slot='subtitle']) {
        color: var(--dz-color-text-muted);
        font-size: 0.875rem;
      }

      .media ::slotted(*) {
        display: block;
        inline-size: 100%;
      }

      .footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem;
        margin-block-start: auto;
        padding-block-start: 0.25rem;
      }
    `,
    ]; }
}
__decorate([
    property()
], DzCard.prototype, "look", void 0);
__decorate([
    state()
], DzCard.prototype, "filled", void 0);
define('dz-card', DzCard);
