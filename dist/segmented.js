var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-segmented> with <dz-segment> inside: a few choices side by side that change what is shown.
import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { glide } from './glide.js';
import { placeAfter } from './keys.js';
export class DzSegment extends LitElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.disabled = false;
    }
    connectedCallback() {
        super.connectedCallback();
        this.setAttribute('role', 'radio');
    }
    updated() {
        if (this.disabled)
            this.setAttribute('aria-disabled', 'true');
        else
            this.removeAttribute('aria-disabled');
    }
    render() {
        return html `<slot name="start"></slot><slot></slot>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        position: relative;
        display: inline-flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        min-block-size: 2rem;
        padding-inline: 1rem;
        border-radius: var(--dz-radius-medium);
        color: var(--dz-color-text-muted);
        font-size: 0.875rem;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        transition: color var(--dz-motion-duration-fast);
        -webkit-tap-highlight-color: transparent;
      }

      :host([aria-checked='true']) {
        color: var(--dz-color-text-default);
      }

      :host([disabled]) {
        opacity: 0.5;
        cursor: not-allowed;
      }

      :host(:focus-visible) {
        outline: 0.125rem solid var(--dz-color-border-focus);
      }

      ::slotted(svg) {
        inline-size: 1.125rem;
        block-size: 1.125rem;
      }

      @media (hover: hover) {
        :host(:hover:not([disabled])) {
          color: var(--dz-color-text-default);
        }
      }

      @media (forced-colors: active) {
        :host([aria-checked='true']) {
          outline: 0.125rem solid Highlight;
        }
      }
    `,
    ]; }
}
__decorate([
    property({ reflect: true })
], DzSegment.prototype, "value", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], DzSegment.prototype, "disabled", void 0);
export class DzSegmented extends LitElement {
    constructor() {
        super(...arguments);
        this.value = '';
        /** What is chosen here, for screen readers. */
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
    focus(options) {
        this.chosen?.focus(options);
    }
    get segments() {
        return [...this.querySelectorAll('dz-segment')];
    }
    get chosen() {
        const { segments } = this;
        return segments.find((segment) => segment.value === this.value) ?? segments.find((segment) => !segment.disabled);
    }
    choose(segment) {
        if (!segment || segment.disabled || segment === this.chosen)
            return;
        this.value = segment.value;
        this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        this.dispatchEvent(new Event('change', { bubbles: true }));
    }
    key(event) {
        const now = event.target.closest('dz-segment');
        const open = this.segments.filter((segment) => !segment.disabled);
        const next = event.key === ' ' ? now : open[placeAfter(event, open.indexOf(now), open.length, 'both', this)];
        if (!next)
            return;
        event.preventDefault();
        next.focus();
        this.choose(next);
    }
    move() {
        glide(this.renderRoot.querySelector('.mark'), this.chosen);
    }
    show() {
        const { chosen } = this;
        for (const segment of this.segments) {
            segment.setAttribute('aria-checked', String(segment === chosen));
            segment.tabIndex = segment === chosen ? 0 : -1;
        }
        this.move();
    }
    updated() {
        this.show();
    }
    render() {
        return html `<div class="row" part="row" role="radiogroup" aria-label=${this.label || nothing} @click=${(event) => this.choose(event.target.closest('dz-segment'))} @keydown=${this.key}>
      <span class="mark" part="mark" hidden></span><slot @slotchange=${this.show}></slot>
    </div>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      .row {
        position: relative;
        display: flex;
        padding: 0.25rem;
        border-radius: var(--dz-radius-large);
        background-color: var(--dz-color-bg-neutral-hover);
      }

      .mark {
        position: absolute;
        inset-block: 0.25rem;
        left: 0;
        inline-size: var(--wide);
        translate: var(--from) 0;
        border-radius: var(--dz-radius-medium);
        background-color: light-dark(#ffffff, var(--dz-color-bg-neutral-active));
        box-shadow: 0 0.0625rem 0.1875rem rgb(0 0 0 / 0.14);
        transition:
          translate var(--dz-motion-duration-normal) var(--dz-motion-easing-standard),
          inline-size var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      .mark[hidden] {
        display: none;
      }
    `,
    ]; }
}
__decorate([
    property()
], DzSegmented.prototype, "value", void 0);
__decorate([
    property()
], DzSegmented.prototype, "label", void 0);
define('dz-segment', DzSegment);
define('dz-segmented', DzSegmented);
