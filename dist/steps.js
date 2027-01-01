var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-steps> with <dz-step> inside: where people are on a way of a few steps.
import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { sign } from './icons.js';
import { languageOf, say } from './words.js';
/** One step. It only holds its words: the row around it draws all of them. */
export class DzStep extends LitElement {
    constructor() {
        super(...arguments);
        this.heading = '';
        this.help = '';
    }
}
__decorate([
    property({ reflect: true })
], DzStep.prototype, "heading", void 0);
__decorate([
    property({ reflect: true })
], DzStep.prototype, "help", void 0);
export class DzSteps extends LitElement {
    constructor() {
        super(...arguments);
        /** The open step, from 1. One more than the last means that all are done. */
        this.current = 1;
        this.label = '';
        this.watch = new MutationObserver(() => this.requestUpdate());
    }
    connectedCallback() {
        super.connectedCallback();
        this.watch.observe(this, { childList: true, subtree: true, attributes: true, attributeFilter: ['heading', 'help'] });
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this.watch.disconnect();
    }
    render() {
        const number = new Intl.NumberFormat(languageOf(this));
        return html `<ol part="list" aria-label=${this.label || nothing}>
      ${[...this.querySelectorAll('dz-step')].map((step, index) => {
            const done = index + 1 < this.current;
            const now = index + 1 === this.current;
            const help = step.getAttribute('help');
            return html `<li class=${done ? 'done' : now ? 'now' : 'next'} aria-current=${now ? 'step' : 'false'}>
          <span class="rail"></span>
          <span class="mark" part="mark">${done ? sign('check') : number.format(index + 1)}</span>
          <span class="words"><span class="heading">${step.getAttribute('heading')}</span>${done ? html `<span class="unseen">, ${say(this, 'done')}</span>` : nothing}${help ? html `<span class="help">${help}</span>` : nothing}</span>
        </li>`;
        })}
    </ol>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: block;
      }

      ol {
        display: flex;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      li {
        --mark: 2.25rem;
        position: relative;
        display: grid;
        flex: 1;
        align-content: start;
        justify-items: center;
        gap: 0.625rem;
        min-inline-size: 0;
        padding-inline: 0.25rem;
        text-align: center;
      }

      /* The rail from the mark before to this one. It fills when that step is done. */
      .rail {
        position: absolute;
        inset-block-start: calc(var(--mark) / 2 - 0.09375rem);
        inset-inline: calc(-50% + var(--mark) / 2 + 0.375rem) calc(50% + var(--mark) / 2 + 0.375rem);
        block-size: 0.1875rem;
        overflow: hidden;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-bg-neutral-active);
      }

      .rail::after {
        content: '';
        position: absolute;
        inset: 0;
        inset-inline-end: 100%;
        background-color: var(--dz-color-bg-brand);
        transition: inset-inline-end var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      li:first-child .rail {
        display: none;
      }

      :is(.done, .now) .rail::after {
        inset-inline-end: 0;
      }

      .mark {
        display: grid;
        place-items: center;
        inline-size: var(--mark);
        block-size: var(--mark);
        border-radius: 50%;
        font-size: 0.9375rem;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        transition: background-color var(--dz-motion-duration-normal), color var(--dz-motion-duration-normal);
      }

      .done .mark {
        background-color: var(--dz-color-bg-brand);
        color: var(--dz-color-text-on-brand);
      }

      .now .mark {
        background-color: var(--dz-color-bg-brand-soft);
        box-shadow: inset 0 0 0 0.125rem var(--dz-color-bg-brand);
        color: var(--dz-color-text-brand);
      }

      .next .mark {
        box-shadow: inset 0 0 0 0.125rem var(--dz-color-bg-neutral-active);
        color: var(--dz-color-text-muted);
      }

      .sign {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      .words {
        display: grid;
        min-inline-size: 0;
        max-inline-size: 100%;
        line-height: 1.5;
      }

      .heading {
        font-weight: 600;
      }

      .next .heading,
      .help {
        color: var(--dz-color-text-muted);
      }

      .help {
        font-size: 0.875rem;
      }
    `,
    ]; }
}
__decorate([
    property({ type: Number })
], DzSteps.prototype, "current", void 0);
__decorate([
    property()
], DzSteps.prototype, "label", void 0);
define('dz-step', DzStep);
define('dz-steps', DzSteps);
