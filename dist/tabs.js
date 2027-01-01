var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-tabs> with <dz-tab> and <dz-tab-panel> inside: parts of one page, one at a time. A tab and its panel have the same value.
import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { base, nextId } from './base.js';
import { define } from './define.js';
import { glide } from './glide.js';
import { placeAfter } from './keys.js';
export class DzTab extends LitElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.disabled = false;
    }
    connectedCallback() {
        super.connectedCallback();
        this.slot = 'tab';
        this.setAttribute('role', 'tab');
        this.id ||= nextId('tab');
    }
    updated() {
        if (this.disabled)
            this.setAttribute('aria-disabled', 'true');
        else
            this.removeAttribute('aria-disabled');
    }
    render() {
        return html `<slot></slot>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: inline-flex;
        flex: none;
        align-items: center;
        gap: 0.5rem;
        min-block-size: 2.75rem;
        border-radius: var(--dz-radius-small);
        font-size: 1rem;
        font-weight: 500;
        white-space: nowrap;
        color: var(--dz-color-text-muted);
        cursor: pointer;
        transition: color var(--dz-motion-duration-fast);
      }

      :host([aria-selected='true']) {
        color: var(--dz-color-text-brand);
      }

      :host([disabled]) {
        opacity: 0.5;
        cursor: not-allowed;
      }

      :host(:focus-visible) {
        outline: 0.125rem solid var(--dz-color-border-focus);
        outline-offset: -0.125rem;
      }

      @media (hover: hover) {
        :host(:hover:not([disabled], [aria-selected='true'])) {
          color: var(--dz-color-text-default);
        }
      }
    `,
    ]; }
}
__decorate([
    property({ reflect: true })
], DzTab.prototype, "value", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], DzTab.prototype, "disabled", void 0);
export class DzTabPanel extends LitElement {
    constructor() {
        super(...arguments);
        this.value = '';
    }
    connectedCallback() {
        super.connectedCallback();
        this.setAttribute('role', 'tabpanel');
        this.id ||= nextId('panel');
    }
    render() {
        return html `<slot></slot>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: block;
        padding-block-start: 1.25rem;
        animation: come var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      @keyframes come {
        from {
          opacity: 0;
          translate: 0 0.375rem;
        }
      }
    `,
    ]; }
}
__decorate([
    property({ reflect: true })
], DzTabPanel.prototype, "value", void 0);
export class DzTabs extends LitElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.label = '';
        this.measure = new ResizeObserver(() => this.move());
    }
    connectedCallback() {
        super.connectedCallback();
        this.measure.observe(this);
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this.measure.disconnect();
    }
    /** Only its own, not those of tabs inside a panel. */
    own(tag) {
        return [...this.children].filter((child) => child.localName === tag);
    }
    get open() {
        const tabs = this.own('dz-tab');
        return tabs.find((tab) => tab.value === this.value) ?? tabs.find((tab) => !tab.disabled);
    }
    choose(tab) {
        if (!tab || tab.disabled || tab === this.open)
            return;
        this.value = tab.value;
        this.dispatchEvent(new Event('change', { bubbles: true }));
    }
    key(event) {
        const tabs = this.own('dz-tab').filter((tab) => !tab.disabled);
        const now = tabs.indexOf(event.target.closest('dz-tab'));
        const next = tabs[placeAfter(event, now, tabs.length, 'row', this)];
        if (!next)
            return;
        event.preventDefault();
        next.focus();
        next.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        this.choose(next);
    }
    move() {
        glide(this.renderRoot.querySelector('.mark'), this.open);
    }
    show() {
        const { open } = this;
        const panels = this.own('dz-tab-panel');
        for (const tab of this.own('dz-tab')) {
            const panel = panels.find((item) => item.value === tab.value);
            tab.setAttribute('aria-selected', String(tab === open));
            tab.tabIndex = tab === open ? 0 : -1;
            // Its width changes when the letters arrive.
            this.measure.observe(tab);
            if (panel) {
                tab.setAttribute('aria-controls', panel.id);
                panel.setAttribute('aria-labelledby', tab.id);
                panel.hidden = tab !== open;
            }
        }
        this.move();
    }
    updated() {
        this.show();
    }
    render() {
        return html `
      <div class="row" part="row" role="tablist" aria-label=${this.label || nothing} @click=${(event) => this.choose(event.target.closest('dz-tab'))} @keydown=${this.key}>
        <slot name="tab" @slotchange=${this.show}></slot>
        <span class="mark" part="mark" hidden></span>
      </div>
      <slot @slotchange=${this.show}></slot>
    `;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: block;
        min-inline-size: 0;
      }

      .row {
        position: relative;
        display: flex;
        gap: 1.5rem;
        overflow-x: auto;
        scrollbar-width: none;
        box-shadow: inset 0 -0.0625rem 0 var(--dz-color-border-default);
      }

      .row::-webkit-scrollbar {
        display: none;
      }

      .mark {
        position: absolute;
        inset-block-end: 0;
        left: 0;
        inline-size: var(--wide);
        block-size: 0.1875rem;
        translate: var(--from) 0;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-bg-brand);
        transition: translate var(--dz-motion-duration-normal) var(--dz-motion-easing-standard), inline-size var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      .mark[hidden] {
        display: none;
      }
    `,
    ]; }
}
__decorate([
    property()
], DzTabs.prototype, "value", void 0);
__decorate([
    property()
], DzTabs.prototype, "label", void 0);
define('dz-tab', DzTab);
define('dz-tab-panel', DzTabPanel);
define('dz-tabs', DzTabs);
