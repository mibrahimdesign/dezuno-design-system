var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-timeline> with <dz-timeline-item> inside: what happened, one after the other.
import { LitElement, css, html, nothing, svg } from 'lit';
import { property } from 'lit/decorators.js';
import { base, oneOf } from './base.js';
import { define } from './define.js';
import { say } from './words.js';
const statuses = ['done', 'current', 'next', 'problem'];
export class DzTimeline extends LitElement {
    connectedCallback() {
        super.connectedCallback();
        if (!this.hasAttribute('role'))
            this.setAttribute('role', 'list');
    }
    render() {
        return html `<slot></slot>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: block;
      }
    `,
    ]; }
}
export class DzTimelineItem extends LitElement {
    constructor() {
        super(...arguments);
        this.heading = '';
        this.text = '';
        /** When, in the words of the page. */
        this.time = '';
        this.status = 'done';
    }
    connectedCallback() {
        super.connectedCallback();
        if (!this.hasAttribute('role'))
            this.setAttribute('role', 'listitem');
    }
    drawMark(status) {
        if (status === 'done')
            return html `<svg viewBox="0 0 16 16">${svg `<path d="M4 8.4L7 11.2L12 5" />`}</svg>`;
        if (status === 'problem')
            return html `<svg viewBox="0 0 16 16">${svg `<path d="M8 4V8.6M8 11.6V11.7" />`}</svg>`;
        if (status === 'next')
            return html `<span class="hollow"></span>`;
        // Now: a quarter ring of the mark goes around.
        return html `<svg class="turning" viewBox="-20 -20 40 40">${svg `<path d="M0 -13A13 13 0 0 1 13 0" /><path class="far" d="M0 13A13 13 0 0 1 -13 0" />`}</svg>`;
    }
    render() {
        const status = oneOf(statuses, this.status);
        return html `<div class="item ${status}" part="item">
      <span class="rail"></span>
      <span class="mark" part="mark" aria-hidden="true"><slot name="icon">${this.drawMark(status)}</slot></span>
      <div class="words">
        ${this.time ? html `<span class="time" part="time">${this.time}</span>` : nothing}
        <span class="heading" part="heading"><span class="unseen">${say(this, status)}: </span>${this.heading}</span>
        ${this.text ? html `<span class="text" part="text">${this.text}</span>` : nothing}
        <slot></slot>
      </div>
    </div>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: block;
      }

      .item {
        --mark: 2.25rem;
        --color: var(--dz-color-bg-brand);
        --on: var(--dz-color-text-on-brand);
        position: relative;
        display: grid;
        grid-template-columns: var(--mark) minmax(0, 1fr);
        gap: 1rem;
        padding-block-end: 1.5rem;
      }

      .problem {
        --color: var(--dz-color-bg-danger-strong);
        --on: var(--dz-color-text-on-danger-strong);
      }

      /* The rail goes from this mark to the next one. The last one has none. */
      .rail {
        position: absolute;
        inset-block: var(--mark) 0;
        inset-inline-start: calc(var(--mark) / 2 - 0.09375rem);
        inline-size: 0.1875rem;
        background-color: var(--dz-color-bg-neutral-active);
      }

      :is(.done, .problem) .rail {
        background-color: var(--color);
      }

      :host(:last-of-type) .rail {
        display: none;
      }

      :host(:last-of-type) .item {
        padding-block-end: 0;
      }

      .mark {
        position: relative;
        display: grid;
        place-items: center;
        inline-size: var(--mark);
        block-size: var(--mark);
        border-radius: 50%;
        background-color: var(--color);
        color: var(--on);
      }

      .mark svg,
      .mark ::slotted(*) {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      .mark svg {
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .current .mark {
        background-color: color-mix(in oklab, var(--color) 16%, var(--dz-color-bg-default));
        color: var(--dz-color-text-brand);
      }

      .mark .turning {
        inline-size: 100%;
        block-size: 100%;
        stroke-width: 5;
        stroke-linecap: butt;
        animation: turn 2.4s linear infinite;
      }

      .far {
        opacity: 0.45;
      }

      @keyframes turn {
        to {
          rotate: 1turn;
        }
      }

      .next .mark {
        border: 0.1875rem solid var(--dz-color-bg-neutral-active);
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-muted);
      }

      .hollow {
        inline-size: 0.5rem;
        block-size: 0.5rem;
        border-radius: 50%;
        background-color: var(--dz-color-border-strong);
      }

      .words {
        display: grid;
        align-content: start;
        gap: 0.25rem;
        padding-block-start: 0.3125rem;
      }

      .time,
      .text {
        color: var(--dz-color-text-muted);
      }

      .time {
        font-size: 0.875rem;
        font-variant-numeric: tabular-nums;
      }

      .heading {
        font-size: 1.125rem;
        font-weight: 600;
        line-height: 1.3;
      }

      .next .heading {
        color: var(--dz-color-text-muted);
      }

      .text {
        line-height: 1.6;
      }

      @media (prefers-reduced-motion: reduce) {
        .mark .turning {
          animation: none;
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzTimelineItem.prototype, "heading", void 0);
__decorate([
    property()
], DzTimelineItem.prototype, "text", void 0);
__decorate([
    property()
], DzTimelineItem.prototype, "time", void 0);
__decorate([
    property()
], DzTimelineItem.prototype, "status", void 0);
define('dz-timeline', DzTimeline);
define('dz-timeline-item', DzTimelineItem);
