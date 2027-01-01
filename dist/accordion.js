var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-accordion>: a heading that opens what is under it. Those with the same name close each other.
import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { sign } from './icons.js';
export class DzAccordion extends LitElement {
    constructor() {
        super(...arguments);
        this.heading = '';
        this.open = false;
        this.name = '';
    }
    static { this.shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true }; }
    toggle() {
        this.open = !this.open;
        if (this.open && this.name) {
            const root = this.getRootNode();
            for (const other of root.querySelectorAll('dz-accordion[open]'))
                if (other !== this && other.name === this.name)
                    other.open = false;
        }
        this.dispatchEvent(new Event('toggle'));
    }
    render() {
        return html `<div class="item" part="item">
      <h3><button type="button" aria-expanded=${this.open ? 'true' : 'false'} aria-controls="panel" @click=${this.toggle}><span>${this.heading}</span><span class="sign-box">${sign('down')}</span></button></h3>
      <div class="panel" id="panel" part="panel" ?inert=${!this.open}><div class="inside"><div class="text"><slot></slot></div></div></div>
    </div>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: block;
      }

      .item {
        border-block-end: 0.0625rem solid var(--dz-color-border-default);
      }

      h3 {
        margin: 0;
      }

      button {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        inline-size: 100%;
        min-block-size: 3.5rem;
        padding: 0.5rem 0;
        border: 0;
        border-radius: var(--dz-radius-medium);
        background: none;
        font-size: 1rem;
        font-weight: 600;
        line-height: 1.5;
        text-align: start;
        cursor: pointer;
      }

      .sign-box {
        display: grid;
        flex: none;
        place-items: center;
        inline-size: 1.75rem;
        block-size: 1.75rem;
        border-radius: 50%;
        color: var(--dz-color-text-muted);
        transition: background-color var(--dz-motion-duration-normal), color var(--dz-motion-duration-normal);
      }

      .sign {
        inline-size: 1.25rem;
        block-size: 1.25rem;
        transition: rotate var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      @media (hover: hover) {
        button:hover .sign-box {
          background-color: var(--dz-color-bg-neutral-hover);
        }
      }

      :host([open]) .sign-box {
        background-color: var(--dz-color-bg-brand-soft);
        color: var(--dz-color-text-brand);
      }

      :host([open]) .sign {
        rotate: 180deg;
      }

      .panel {
        display: grid;
        grid-template-rows: 0fr;
        visibility: hidden;
        transition: grid-template-rows var(--dz-motion-duration-move) var(--dz-motion-easing-standard), visibility var(--dz-motion-duration-move);
      }

      :host([open]) .panel {
        grid-template-rows: 1fr;
        visibility: visible;
      }

      .inside {
        min-block-size: 0;
        overflow: hidden;
      }

      .text {
        padding-block-end: 1.25rem;
        padding-inline-end: 2.75rem;
        line-height: 1.6;
        color: var(--dz-color-text-muted);
      }
    `,
    ]; }
}
__decorate([
    property()
], DzAccordion.prototype, "heading", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], DzAccordion.prototype, "open", void 0);
__decorate([
    property({ reflect: true })
], DzAccordion.prototype, "name", void 0);
define('dz-accordion', DzAccordion);
