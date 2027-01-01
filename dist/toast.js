var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// toast({ heading, text }): a short answer to what people just did. It leaves by itself, and waits while the mouse or the focus is on it.
import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';
import { base, bowl, oneOf, timeOf, tones } from './base.js';
import { define } from './define.js';
import { sign, signOf } from './icons.js';
import { say } from './words.js';
const variants = ['success', 'info', 'warning', 'error'];
let count = 0;
/** The place all toasts appear in. toast() makes one when the page has none. */
export class DzToaster extends LitElement {
    constructor() {
        super(...arguments);
        this.lang = '';
        this.list = [];
    }
    /** Returns what closes it. */
    show(options) {
        const item = { ...options, key: ++count, left: options.duration ?? (options.action ? 8000 : 5000), since: 0, timer: 0 };
        this.list = [...this.list, item].slice(-4);
        // Over everything, also over an open dialog.
        const place = this;
        if (place.matches(':popover-open'))
            place.hidePopover();
        place.showPopover();
        this.run(item);
        return () => this.close(item);
    }
    connectedCallback() {
        super.connectedCallback();
        this.setAttribute('popover', 'manual');
    }
    run(item) {
        if (!item.left)
            return;
        item.since = performance.now();
        item.timer = window.setTimeout(() => this.close(item), item.left);
    }
    rest(item) {
        clearTimeout(item.timer);
        if (item.left)
            item.left = Math.max(1000, item.left - (performance.now() - item.since));
    }
    async close(item) {
        clearTimeout(item.timer);
        const element = this.renderRoot.querySelector(`[data-key="${item.key}"]`);
        const duration = timeOf(this, 'normal');
        if (element && duration)
            await element.animate({ opacity: 0, scale: 0.94 }, { duration, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => undefined);
        this.list = this.list.filter((other) => other !== item);
        await this.updateComplete;
        if (!this.list.length && this.matches(':popover-open'))
            this.hidePopover();
    }
    render() {
        return html `<div class="list" role="region" aria-label=${say(this, 'notices')}>
      ${repeat(this.list, (item) => item.key, (item) => {
            const tone = oneOf(variants, item.variant ?? 'success');
            return html `<div
            class="toast ${tone}"
            data-key=${item.key}
            role=${tone === 'error' ? 'alert' : 'status'}
            @pointerenter=${() => this.rest(item)}
            @pointerleave=${() => this.run(item)}
            @focusin=${() => this.rest(item)}
            @focusout=${() => this.run(item)}
          >
            <span class="bowl">${sign(signOf(tone))}</span>
            <div class="body">
              <div class="words"><strong>${item.heading}</strong>${item.text ? html `<span>${item.text}</span>` : nothing}</div>
              ${item.action
                ? html `<button
                    type="button"
                    class="action"
                    @click=${() => {
                    item.action?.run();
                    void this.close(item);
                }}
                  >${item.action.label}</button>`
                : nothing}
              <button type="button" class="close" aria-label=${say(this, 'close')} @click=${() => this.close(item)}>${sign('close')}</button>
            </div>
          </div>`;
        })}
    </div>`;
    }
    static { this.styles = [
        base,
        bowl,
        tones,
        css `
      :host {
        position: fixed;
        inset: auto;
        inset-block-end: max(1rem, env(safe-area-inset-bottom));
        inset-inline-end: 1rem;
        inline-size: min(25rem, calc(100vw - 2rem));
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        overflow: visible;
      }

      :host(:not(:popover-open)) {
        display: none;
      }

      .list {
        display: grid;
        gap: 0.5rem;
      }

      .toast {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 0.75rem;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-default);
        box-shadow: 0 1rem 2.5rem -0.75rem rgb(0 0 0 / 0.28);
        animation: come var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      @keyframes come {
        from {
          translate: 0 1.5rem;
          opacity: 0;
        }
      }

      .bowl {
        --tall: 2.5rem;
        background-color: var(--soft);
        color: var(--ink);
      }

      .bowl .sign {
        inline-size: 1.5rem;
        block-size: 1.5rem;
      }

      .body {
        display: flex;
        flex: 1;
        align-items: center;
        gap: 0.25rem;
        min-inline-size: 0;
        min-block-size: 2.5rem;
        line-height: 1.5;
      }

      .words {
        flex: 1;
        min-inline-size: 0;
      }

      strong,
      .words span {
        display: block;
      }

      strong {
        font-weight: 600;
      }

      .words span {
        color: var(--dz-color-text-muted);
        font-size: 0.9375rem;
      }

      button {
        flex: none;
        min-block-size: 2rem;
        border: 0;
        background: none;
        cursor: pointer;
      }

      .action {
        padding-inline: 0.75rem;
        border-radius: var(--dz-radius-medium);
        font-weight: 500;
        color: var(--dz-color-text-brand);
      }

      .close {
        display: grid;
        place-items: center;
        inline-size: 2rem;
        padding: 0;
        border-radius: 50%;
        color: var(--dz-color-text-muted);
      }

      .close .sign {
        inline-size: 1.125rem;
        block-size: 1.125rem;
      }

      @media (hover: hover) {
        button:hover {
          background-color: var(--dz-color-bg-neutral-hover);
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzToaster.prototype, "lang", void 0);
__decorate([
    state()
], DzToaster.prototype, "list", void 0);
define('dz-toaster', DzToaster);
export function toast(options) {
    let place = document.querySelector('dz-toaster');
    if (!place) {
        place = document.createElement('dz-toaster');
        document.body.append(place);
    }
    return place.show(options);
}
