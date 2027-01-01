var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-message>: something people should know, in its place on the page. Its sign stands on the bowl of the mark.
import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { base, bowl, oneOf, tones } from './base.js';
import { define } from './define.js';
import { sign, signOf } from './icons.js';
import { say } from './words.js';
const variants = ['info', 'success', 'warning', 'error', 'neutral'];
export class DzMessage extends LitElement {
    constructor() {
        super(...arguments);
        this.heading = '';
        this.variant = 'info';
        this.closable = false;
    }
    close() {
        if (this.dispatchEvent(new Event('close', { cancelable: true })))
            this.hidden = true;
    }
    render() {
        const tone = oneOf(variants, this.variant);
        return html `<div class="message ${tone}" part="message" role=${tone === 'error' ? 'alert' : 'status'}>
      <span class="bowl">${sign(signOf(tone))}</span>
      <div class="body" part="body">
        <div class="words">${this.heading ? html `<strong part="heading">${this.heading}</strong>` : nothing}<slot></slot></div>
        <slot name="actions"></slot>
      </div>
      ${this.closable ? html `<button type="button" aria-label=${say(this, 'close')} @click=${this.close}>${sign('close')}</button>` : nothing}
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

      .message {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 0.75rem;
        border-radius: var(--dz-radius-xlarge);
        background-color: var(--soft);
      }

      .bowl {
        --tall: 2.5rem;
        background-color: var(--fill);
        color: var(--on);
      }

      .bowl .sign {
        inline-size: 1.5rem;
        block-size: 1.5rem;
      }

      .body {
        display: flex;
        flex: 1;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem 0.75rem;
        min-inline-size: 0;
        min-block-size: 2.5rem;
        line-height: 1.6;
      }

      .words {
        flex: 1 1 12rem;
        min-inline-size: 0;
      }

      strong {
        display: block;
        font-weight: 600;
      }

      button {
        display: grid;
        flex: none;
        place-items: center;
        inline-size: 2rem;
        block-size: 2rem;
        margin-block: 0.25rem;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: none;
        cursor: pointer;
      }

      button .sign {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      @media (hover: hover) {
        button:hover {
          background-color: color-mix(in oklab, var(--ink) 14%, transparent);
        }
      }

      @media (forced-colors: active) {
        .message {
          border: 0.0625rem solid;
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzMessage.prototype, "heading", void 0);
__decorate([
    property()
], DzMessage.prototype, "variant", void 0);
__decorate([
    property({ type: Boolean })
], DzMessage.prototype, "closable", void 0);
define('dz-message', DzMessage);
