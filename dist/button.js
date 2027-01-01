var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-button>: an action. What leads to another page is a link, not a button.
import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { base, oneOf } from './base.js';
import { define } from './define.js';
import { say } from './words.js';
const variants = ['primary', 'accent', 'secondary', 'destructive'];
const looks = ['fill', 'outline', 'subtle'];
const sizes = ['large', 'medium', 'small'];
const types = ['button', 'submit', 'reset'];
export class DzButton extends LitElement {
    static { this.formAssociated = true; }
    static { this.shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true }; }
    constructor() {
        super();
        this.variant = 'primary';
        this.look = 'fill';
        this.size = 'large';
        this.type = 'button';
        /** A name for screen readers, for a button that shows only an icon. */
        this.label = '';
        this.disabled = false;
        this.loading = false;
        this.block = false;
        this.internals = this.attachInternals();
        this.stopWhenOff = (event) => {
            if (!this.off && !this.loading)
                return;
            event.preventDefault();
            event.stopImmediatePropagation();
        };
        // An inactive button must not answer a click that comes from code or from a label.
        this.addEventListener('click', this.stopWhenOff, { capture: true });
    }
    /** Switched off by itself or by the fieldset around it. */
    get off() {
        return this.disabled || this.matches(':disabled');
    }
    formDisabledCallback() {
        // Our own disabled attribute calls this too, in the middle of an update, where a request is lost.
        queueMicrotask(() => this.requestUpdate());
    }
    press(event) {
        const form = this.internals.form;
        if (!form || this.type === 'button')
            return;
        // After the listeners of the page, so that they can still stop it.
        queueMicrotask(() => {
            if (event.defaultPrevented)
                return;
            if (this.type === 'submit')
                form.requestSubmit();
            else
                form.reset();
        });
    }
    render() {
        const look = `button ${oneOf(variants, this.variant)} ${oneOf(looks, this.look)} ${oneOf(sizes, this.size)}`;
        const content = html `
      <span class="content"><slot name="start"></slot><span class="text"><slot></slot></span><slot name="end"></slot></span>
      ${this.loading ? html `<span class="wait" aria-hidden="true"></span>` : nothing}
    `;
        return html `<button
      class=${look}
      part="button"
      type="button"
      ?disabled=${this.off}
      aria-disabled=${this.loading ? 'true' : nothing}
      aria-busy=${this.loading ? 'true' : nothing}
      aria-label=${this.loading ? `${this.label || this.textContent?.trim()}, ${say(this, 'loading')}` : this.label || nothing}
      @click=${this.press}
    >${content}</button>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      :host([block]) {
        display: block;
      }

      .button {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        inline-size: 100%;
        min-block-size: var(--height);
        padding: 0.25rem var(--side);
        border: 0.0625rem solid transparent;
        border-radius: var(--dz-radius-medium);
        background-color: var(--ground);
        color: var(--letters);
        font-size: var(--font);
        font-weight: 500;
        line-height: 1.3;
        text-align: center;
        cursor: pointer;
        transition:
          background-color var(--dz-motion-duration-fast) var(--dz-motion-easing-standard),
          border-color var(--dz-motion-duration-fast) var(--dz-motion-easing-standard),
          scale var(--dz-motion-duration-fast) var(--dz-motion-easing-standard);
        -webkit-tap-highlight-color: transparent;
      }

      .large {
        --height: var(--dz-size-control-large);
        --side: 1.5rem;
        --font: 1rem;
      }

      .medium {
        --height: var(--dz-size-control-medium);
        --side: 1.125rem;
        --font: 0.9375rem;
      }

      .small {
        --height: var(--dz-size-control-small);
        --side: 0.875rem;
        --font: 0.875rem;
      }

      /* Each variant brings its colors. The looks below choose among them. */
      .primary {
        --ground: var(--dz-color-text-default);
        --hover: color-mix(in oklab, var(--dz-color-text-default) 84%, var(--dz-color-bg-default));
        --active: color-mix(in oklab, var(--dz-color-text-default) 72%, var(--dz-color-bg-default));
        --letters: var(--dz-color-bg-default);
        --quiet: var(--dz-color-text-default);
      }

      .accent {
        --ground: var(--dz-color-bg-brand);
        --hover: var(--dz-color-bg-brand-hover);
        --active: var(--dz-color-bg-brand-active);
        --letters: var(--dz-color-text-on-brand);
        --quiet: var(--dz-color-text-brand);
      }

      .secondary {
        --ground: var(--dz-color-bg-neutral-hover);
        --hover: var(--dz-color-bg-neutral-active);
        --active: var(--dz-color-bg-neutral-active);
        --letters: var(--dz-color-text-default);
        --quiet: var(--dz-color-text-default);
      }

      .destructive {
        --ground: var(--dz-color-bg-danger-strong);
        --hover: var(--dz-color-bg-danger-strong-hover);
        --active: var(--dz-color-bg-danger-strong-active);
        --letters: var(--dz-color-text-on-danger-strong);
        --quiet: var(--dz-color-text-danger);
      }

      .outline,
      .subtle {
        --ground: transparent;
        --hover: color-mix(in oklab, var(--quiet) 9%, transparent);
        --active: color-mix(in oklab, var(--quiet) 16%, transparent);
        --letters: var(--quiet);
      }

      .outline {
        border-color: var(--dz-color-border-strong);
      }

      @media (hover: hover) {
        .button:hover:not(:disabled, [aria-disabled]) {
          background-color: var(--hover);
        }
      }

      .button:active:not(:disabled, [aria-disabled]) {
        background-color: var(--active);
        scale: 0.98;
      }

      .content {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        transition: opacity var(--dz-motion-duration-fast);
      }

      .text {
        min-inline-size: 0;
      }

      ::slotted(svg) {
        flex: none;
        inline-size: 1.25em;
        block-size: 1.25em;
      }

      :host(:disabled) .button {
        border-color: transparent;
        background-color: var(--dz-color-bg-disabled);
        color: var(--dz-color-text-disabled);
        cursor: not-allowed;
      }

      :host([loading]) .button {
        cursor: progress;
      }

      :host([loading]) .content {
        opacity: 0;
      }

      /* A quarter of the bowl of the mark, turning. */
      .wait {
        position: absolute;
        inline-size: 1.125rem;
        block-size: 1.125rem;
        border: 0.1875rem solid color-mix(in oklab, currentColor 28%, transparent);
        border-block-start-color: currentColor;
        border-radius: 50%;
        animation: turn 900ms linear infinite;
      }

      @keyframes turn {
        to {
          rotate: 1turn;
        }
      }

      @media (forced-colors: active) {
        .button {
          border-color: ButtonText;
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzButton.prototype, "variant", void 0);
__decorate([
    property()
], DzButton.prototype, "look", void 0);
__decorate([
    property()
], DzButton.prototype, "size", void 0);
__decorate([
    property()
], DzButton.prototype, "type", void 0);
__decorate([
    property()
], DzButton.prototype, "label", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], DzButton.prototype, "disabled", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], DzButton.prototype, "loading", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], DzButton.prototype, "block", void 0);
define('dz-button', DzButton);
