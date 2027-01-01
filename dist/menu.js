var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-menu>: actions behind a button. The button goes in the slot "trigger", the actions are <dz-menu-item> tags.
import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { placeAfter } from './keys.js';
import { keepBeside } from './place.js';
export class DzMenuItem extends LitElement {
    constructor() {
        super(...arguments);
        this.disabled = false;
        /** "destructive" is for what cannot be taken back. */
        this.variant = 'default';
    }
    connectedCallback() {
        super.connectedCallback();
        this.setAttribute('role', 'menuitem');
        this.tabIndex = -1;
    }
    updated() {
        if (this.disabled)
            this.setAttribute('aria-disabled', 'true');
        else
            this.removeAttribute('aria-disabled');
    }
    render() {
        return html `<slot name="start"></slot><span class="text"><slot></slot></span><slot name="end"></slot>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        min-block-size: 2.75rem;
        padding-inline: 0.875rem;
        border-radius: 1.125rem;
        outline: 0;
        font-size: 1rem;
        cursor: pointer;
        user-select: none;
      }

      .text {
        flex: 1;
      }

      ::slotted(:is(svg, [slot='start'])) {
        flex: none;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        color: var(--dz-color-text-muted);
      }

      :host(:focus) {
        background-color: var(--dz-color-bg-neutral-hover);
      }

      :host([variant='destructive']) {
        color: var(--dz-color-text-danger);
      }

      :host([variant='destructive']) ::slotted([slot='start']) {
        color: inherit;
      }

      :host([variant='destructive']:focus) {
        background-color: var(--dz-color-bg-danger);
      }

      :host([disabled]) {
        opacity: 0.5;
        cursor: not-allowed;
      }

      @media (forced-colors: active) {
        :host(:focus) {
          outline: 0.125rem solid Highlight;
        }
      }
    `,
    ]; }
}
__decorate([
    property({ type: Boolean, reflect: true })
], DzMenuItem.prototype, "disabled", void 0);
__decorate([
    property({ reflect: true })
], DzMenuItem.prototype, "variant", void 0);
export class DzMenu extends LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.label = '';
        this.typed = '';
        this.typing = 0;
        this.outside = (event) => {
            if (!event.composedPath().includes(this))
                this.close(false);
        };
    }
    get items() {
        return [...this.querySelectorAll('dz-menu-item')].filter((item) => !item.disabled && !item.hidden);
    }
    get opener() {
        return this.querySelector('[slot="trigger"]');
    }
    get box() {
        return this.renderRoot.querySelector('.box');
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this.close(false);
    }
    show(last = false) {
        const { box, opener } = this;
        if (!box || !opener || this.open)
            return;
        this.open = true;
        box.showPopover();
        this.letGo = keepBeside(opener, box, false, false);
        opener.setAttribute('aria-expanded', 'true');
        document.addEventListener('pointerdown', this.outside);
        this.items.at(last ? -1 : 0)?.focus({ preventScroll: true });
    }
    close(back = true) {
        if (!this.open)
            return;
        this.open = false;
        this.letGo?.();
        if (this.box?.matches(':popover-open'))
            this.box.hidePopover();
        this.opener?.setAttribute('aria-expanded', 'false');
        document.removeEventListener('pointerdown', this.outside);
        if (back)
            this.opener?.focus();
    }
    /** The page listens to the click of the item. A key makes the same click. */
    choose(event) {
        if (this.itemOf(event))
            this.close();
        else
            event.stopPropagation();
    }
    itemOf(event) {
        const item = event.target.closest('dz-menu-item');
        return item && !item.disabled ? item : undefined;
    }
    key(event) {
        const { items } = this;
        const now = items.indexOf(event.target);
        const next = placeAfter(event, now, items.length, 'list', this);
        if (next >= 0)
            items[next]?.focus();
        else if (event.key === 'Enter' || event.key === ' ')
            this.itemOf(event)?.click();
        else if (event.key === 'Escape')
            this.close();
        else if (event.key === 'Tab') {
            this.close();
            return;
        }
        else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey)
            this.find(event.key, items, now);
        else
            return;
        event.preventDefault();
        event.stopPropagation();
    }
    /** Typing the first letters goes to the item. */
    find(letter, items, now) {
        clearTimeout(this.typing);
        this.typed += letter.toLowerCase();
        this.typing = window.setTimeout(() => (this.typed = ''), 600);
        const from = this.typed.length > 1 ? now : now + 1;
        [...items.slice(from), ...items.slice(0, from)].find((item) => item.textContent?.trim().toLowerCase().startsWith(this.typed))?.focus();
    }
    openerKey(event) {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')
            return;
        event.preventDefault();
        this.show(event.key === 'ArrowUp');
    }
    prepare() {
        this.opener?.setAttribute('aria-haspopup', 'menu');
        this.opener?.setAttribute('aria-expanded', String(this.open));
    }
    render() {
        return html `
      <slot name="trigger" @slotchange=${this.prepare} @click=${() => (this.open ? this.close() : this.show())} @keydown=${this.openerKey}></slot>
      <div
        class="box"
        part="menu"
        popover="manual"
        role="menu"
        aria-label=${this.label || nothing}
        @click=${this.choose}
        @keydown=${this.key}
        @pointermove=${(event) => this.itemOf(event)?.focus({ preventScroll: true })}
      ><slot></slot></div>
    `;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: inline-block;
      }

      /* The window under the button. */
      .box {
        position: fixed;
        inset: auto;
        min-inline-size: 14rem;
        max-inline-size: calc(100vw - 1rem);
        max-block-size: calc(100dvh - 1rem);
        margin: 0;
        padding: 0.375rem;
        overflow-y: auto;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-default);
        box-shadow: 0 1rem 2.5rem -0.75rem rgb(0 0 0 / 0.28);
      }

      .box:popover-open {
        animation: drop var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      @keyframes drop {
        from {
          opacity: 0;
          translate: 0 -0.5rem;
        }
      }
    `,
    ]; }
}
__decorate([
    property({ type: Boolean, reflect: true })
], DzMenu.prototype, "open", void 0);
__decorate([
    property()
], DzMenu.prototype, "label", void 0);
define('dz-menu-item', DzMenuItem);
define('dz-menu', DzMenu);
