var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-tooltip>: a few words about what is inside it. They come with the mouse and with the focus.
import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { keepBeside } from './place.js';
export class DzTooltip extends LitElement {
    constructor() {
        super();
        this.text = '';
        this.timer = 0;
        this.escape = (event) => {
            if (event.key === 'Escape')
                this.hide();
        };
        this.addEventListener('pointerenter', (event) => {
            if (event.pointerType !== 'touch')
                this.timer = window.setTimeout(() => this.show(), 250);
        });
        this.addEventListener('pointerleave', () => this.hide());
        this.addEventListener('focusin', () => {
            if (this.querySelector(':focus-visible'))
                this.show();
        });
        this.addEventListener('focusout', () => this.hide());
        this.addEventListener('pointerdown', () => this.hide());
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this.hide();
    }
    get box() {
        return this.renderRoot.querySelector('.box');
    }
    show() {
        const { box } = this;
        const anchor = this.firstElementChild;
        if (!box || !anchor || !this.text || box.matches(':popover-open'))
            return;
        box.showPopover();
        this.letGo = keepBeside(anchor, box, true, true);
        document.addEventListener('keydown', this.escape, { capture: true });
    }
    hide() {
        clearTimeout(this.timer);
        this.letGo?.();
        this.letGo = undefined;
        document.removeEventListener('keydown', this.escape, { capture: true });
        if (this.box?.matches(':popover-open'))
            this.box.hidePopover();
    }
    /** The words are told to the screen reader on the element itself, since an id does not reach through a shadow root. */
    tell() {
        this.firstElementChild?.setAttribute('aria-description', this.text);
    }
    updated(changed) {
        if (changed.has('text'))
            this.tell();
    }
    render() {
        return html `<slot @slotchange=${this.tell}></slot><span class="box" part="tooltip" popover="manual" aria-hidden="true">${this.text}</span>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: inline-block;
      }

      .box {
        position: fixed;
        inset: auto;
        max-inline-size: min(18rem, calc(100vw - 1rem));
        margin: 0;
        padding: 0.375rem 0.75rem;
        border: 0;
        border-radius: var(--dz-radius-medium);
        background-color: var(--dz-color-text-default);
        color: var(--dz-color-bg-default);
        font-size: 0.875rem;
        line-height: 1.5;
        pointer-events: none;
      }

      .box:popover-open {
        animation: come var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      @keyframes come {
        from {
          opacity: 0;
          translate: 0 0.25rem;
          scale: 0.96;
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzTooltip.prototype, "text", void 0);
define('dz-tooltip', DzTooltip);
