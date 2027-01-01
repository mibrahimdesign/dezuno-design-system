var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-dialog>: a window over the page that wants an answer. On a phone it comes from the lower edge.
import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { sign } from './icons.js';
import { say } from './words.js';
export class DzDialog extends LitElement {
    constructor() {
        super(...arguments);
        this.heading = '';
        this.open = false;
        /** Only the buttons of the page close it. */
        this.locked = false;
        this.hasFooter = false;
        /** A press that began inside and ended outside, such as selecting text, keeps it open. */
        this.from = null;
    }
    get window() {
        return this.renderRoot.querySelector('dialog');
    }
    show() {
        this.open = true;
    }
    close() {
        this.open = false;
    }
    updated(changed) {
        if (!changed.has('open'))
            return;
        const { window: box } = this;
        if (this.open && !box?.open)
            box?.showModal();
        else if (!this.open && box?.open)
            box.close();
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this.open = false;
    }
    closed() {
        this.open = false;
        this.dispatchEvent(new Event('close'));
    }
    cancel(event) {
        if (this.locked)
            event.preventDefault();
    }
    press(event) {
        const { window: box } = this;
        if (!this.locked && event.target === box && this.from === box)
            this.close();
    }
    render() {
        return html `<dialog
      part="dialog"
      aria-labelledby=${this.heading ? 'heading' : nothing}
      @close=${this.closed}
      @cancel=${this.cancel}
      @pointerdown=${(event) => (this.from = event.target)}
      @click=${this.press}
    >
      <div class="sheet">
        <div class="head">
          ${this.heading ? html `<h2 id="heading" part="heading">${this.heading}</h2>` : nothing}
          ${this.locked ? nothing : html `<button type="button" aria-label=${say(this, 'close')} @click=${this.close}>${sign('close')}</button>`}
        </div>
        <div class="body" part="body"><slot></slot></div>
        <div class="foot" part="footer" ?hidden=${!this.hasFooter}><slot name="footer" @slotchange=${(event) => (this.hasFooter = event.target.assignedNodes().length > 0)}></slot></div>
      </div>
    </dialog>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: contents;
      }

      dialog {
        inline-size: min(30rem, calc(100vw - 2rem));
        max-block-size: min(44rem, calc(100dvh - 2rem));
        padding: 0;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-default);
        box-shadow: 0 1.5rem 4rem -1rem rgb(0 0 0 / 0.4);
        opacity: 0;
        translate: 0 1.5rem;
        transition: opacity var(--dz-motion-duration-normal), translate var(--dz-motion-duration-normal) var(--dz-motion-easing-standard), overlay var(--dz-motion-duration-normal) allow-discrete, display var(--dz-motion-duration-normal) allow-discrete;
      }

      dialog[open] {
        opacity: 1;
        translate: 0 0;
      }

      @starting-style {
        dialog[open] {
          opacity: 0;
          translate: 0 1.5rem;
        }
      }

      dialog::backdrop {
        background-color: rgb(0 0 0 / 0.5);
        animation: dim var(--dz-motion-duration-normal);
      }

      @keyframes dim {
        from {
          opacity: 0;
        }
      }

      .sheet {
        padding: 1.5rem;
      }

      .head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
      }

      h2 {
        margin: 0;
        font-size: 1.25rem;
        font-weight: 600;
        line-height: 1.5;
      }

      .head button {
        display: grid;
        flex: none;
        place-items: center;
        inline-size: 2.25rem;
        block-size: 2.25rem;
        margin: -0.1875rem;
        margin-inline-start: auto;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: none;
        color: var(--dz-color-text-muted);
        cursor: pointer;
      }

      .head .sign {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      @media (hover: hover) {
        .head button:hover {
          background-color: var(--dz-color-bg-neutral-hover);
        }
      }

      .body {
        margin-block-start: 0.5rem;
        line-height: 1.6;
      }

      .foot {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 0.5rem;
        margin-block-start: 1.5rem;
      }

      .foot[hidden] {
        display: none;
      }

      @media (max-width: 32rem) {
        dialog {
          inline-size: 100%;
          max-inline-size: 100%;
          margin-block-end: 0;
          border-radius: 1.5rem 1.5rem 0 0;
        }

        .sheet {
          padding-block-end: max(1.5rem, env(safe-area-inset-bottom));
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzDialog.prototype, "heading", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], DzDialog.prototype, "open", void 0);
__decorate([
    property({ type: Boolean })
], DzDialog.prototype, "locked", void 0);
__decorate([
    state()
], DzDialog.prototype, "hasFooter", void 0);
define('dz-dialog', DzDialog);
