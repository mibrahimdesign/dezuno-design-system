var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-otp>: the code from a message. When it is right, the boxes join into the bowl of the mark.
import { css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { base, oneOf, timeOf } from './base.js';
import { define } from './define.js';
import { Field, fieldStyles } from './field.js';
import { sign } from './icons.js';
const states = ['', 'checking', 'right', 'wrong'];
/** Arabic and Persian digits become 0 to 9, and everything else goes. */
const digitsOf = (text) => text
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/\D/g, '');
export class DzOtp extends Field {
    constructor() {
        super(...arguments);
        this.value = '';
        this.length = 6;
        /** What the page knows about the code. The field never decides it. */
        this.state = '';
        /** Said under the field together with the state. */
        this.message = '';
        this.active = false;
    }
    get count() {
        return Math.min(8, Math.max(4, Math.round(this.length) || 6));
    }
    formValue() {
        return this.value;
    }
    startAgain() {
        this.value = this.getAttribute('value') ?? '';
        this.state = '';
    }
    get wrong() {
        return this.state === 'wrong' ? this.message || this.error : super.wrong;
    }
    typed(event) {
        const field = event.target;
        const before = this.value;
        this.value = digitsOf(field.value).slice(0, this.count);
        field.value = this.value;
        if (this.state === 'wrong')
            this.state = '';
        this.answered();
        this.tellForm();
        if (this.value.length === this.count && before !== this.value) {
            this.dispatchEvent(new Event('complete', { bubbles: true }));
        }
    }
    updated(changed) {
        super.updated(changed);
        const code = this.renderRoot.querySelector('.code');
        code?.style.setProperty('--count', String(this.count));
        code?.style.setProperty('--at', String(Math.min(this.value.length, this.count - 1)));
        this.renderRoot.querySelectorAll('.box-of').forEach((box, index) => box.style.setProperty('--index', String(index)));
        if (changed.has('state') && this.state === 'wrong')
            this.shake();
    }
    shake() {
        const boxes = this.renderRoot.querySelector('.boxes');
        const duration = timeOf(this, 'slow');
        if (duration)
            boxes?.animate({ translate: ['0', '-0.5rem', '0.4rem', '-0.25rem', '0.125rem', '0'] }, { duration, easing: 'ease-out' });
    }
    render() {
        const now = oneOf(states, this.state);
        const busy = now === 'checking' || now === 'right';
        return html `
      ${this.drawLabel('field')}
      <div class="code ${now || 'open'} ${this.wrong ? 'is-wrong' : ''}" part="code">
        <div class="boxes" aria-hidden="true">
          <span class="plate"></span>
          ${Array.from({ length: this.count }, (_, index) => html `<span class="box-of ${this.value[index] ? 'is-full' : ''}"><span class="figure">${this.value[index] ?? ''}</span></span>`)}
          ${this.active && !busy ? html `<span class="here ${this.value.length < this.count ? 'is-empty' : ''}"></span>` : nothing}
          ${now === 'right' || now === 'wrong' ? html `<span class="seal">${sign(now === 'right' ? 'check' : 'close')}</span>` : nothing}
        </div>
        <input
          id="field"
          inputmode="numeric"
          autocomplete="one-time-code"
          .value=${live(this.value)}
          minlength=${this.count}
          maxlength=${this.count + 4}
          ?required=${this.required}
          ?disabled=${this.off}
          ?readonly=${busy}
          aria-invalid=${this.wrong ? 'true' : nothing}
          aria-describedby="note said"
          @input=${this.typed}
          @change=${this.pass}
          @focus=${() => (this.active = true)}
          @blur=${() => (this.active = false)}
        />
      </div>
      <div class="note said ${now}" id="said" role="status" ?hidden=${!this.message || now === 'wrong'}>${now === 'wrong' ? '' : this.message}</div>
      ${this.drawNote()}
    `;
    }
    static { this.styles = [
        base,
        fieldStyles,
        css `
      :host {
        inline-size: fit-content;
      }

      /* Codes are read from the left in Arabic too. */
      .code {
        --wide: clamp(2.25rem, 11.5vw, 3rem);
        --high: 3.5rem;
        --space: clamp(0.25rem, 1.5vw, 0.5rem);
        position: relative;
        inline-size: fit-content;
        direction: ltr;
      }

      .boxes {
        position: relative;
        display: flex;
        gap: var(--space);
        border-radius: var(--dz-radius-large);
      }

      .box-of {
        position: relative;
        display: grid;
        place-items: center;
        inline-size: var(--wide);
        block-size: var(--high);
        border: 0.0625rem solid var(--dz-color-border-strong);
        border-radius: var(--dz-radius-large);
        background-color: var(--dz-color-bg-default);
        font-size: 1.5rem;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        line-height: 1;
        transition:
          background-color var(--dz-motion-duration-normal) var(--dz-motion-easing-standard),
          border-color var(--dz-motion-duration-normal) var(--dz-motion-easing-standard),
          color var(--dz-motion-duration-normal) var(--dz-motion-easing-standard),
          translate var(--dz-motion-duration-slow) calc(var(--index) * 30ms) var(--dz-motion-easing-standard);
      }

      /* A new digit rises into its box. */
      .figure {
        transition:
          translate var(--dz-motion-duration-normal) var(--dz-motion-easing-lively),
          scale var(--dz-motion-duration-normal) var(--dz-motion-easing-lively);
      }

      .box-of:not(.is-full) .figure {
        translate: 0 0.75rem;
        scale: 0.7;
        transition: none;
      }

      .is-full {
        border-color: var(--dz-color-border-focus);
      }

      /* One ring for all boxes. It travels to the box that gets the next digit. */
      .here {
        position: absolute;
        inset-block: 0;
        left: 0;
        display: grid;
        place-items: center;
        inline-size: var(--wide);
        border: 0.125rem solid var(--dz-color-border-focus);
        border-radius: var(--dz-radius-large);
        box-shadow: 0 0 0 0.1875rem color-mix(in oklab, var(--dz-color-border-focus) 24%, transparent);
        translate: calc(var(--at) * (var(--wide) + var(--space))) 0;
        transition: translate var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      .here.is-empty::after {
        content: '';
        inline-size: 0.125rem;
        block-size: 1.5rem;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-border-focus);
        animation: blink 1.1s step-end infinite;
      }

      @keyframes blink {
        50% {
          opacity: 0;
        }
      }

      /* Checking: a quiet wave runs through the boxes. */
      .checking .box-of {
        animation: wait 1.2s calc(var(--index) * 100ms) ease-in-out infinite;
      }

      @keyframes wait {
        30% {
          background-color: var(--dz-color-bg-brand-soft);
          translate: 0 -0.1875rem;
        }

        60% {
          translate: 0 0;
        }
      }

      /* Right: a plate runs in behind the digits, flat at the start and round at the end, and they move together for the sign. */
      .plate {
        position: absolute;
        inset: 0;
        border-radius: var(--dz-radius-large);
        background-color: var(--dz-color-text-success);
        clip-path: inset(0 100% 0 0);
      }

      .right .plate {
        border-radius: var(--dz-radius-large) calc(var(--high) / 2) calc(var(--high) / 2) var(--dz-radius-large);
        clip-path: inset(0);
        transition: clip-path var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      .right .box-of {
        border-color: transparent;
        background-color: transparent;
        color: var(--dz-color-bg-default);
        translate: calc(var(--high) * -0.85 * (var(--index) + 0.5) / var(--count)) 0;
      }

      .seal {
        position: absolute;
        display: grid;
        place-items: center;
        border-radius: 50%;
        animation: pop var(--dz-motion-duration-slow) var(--dz-motion-duration-normal) var(--dz-motion-easing-lively) backwards;
      }

      .right .seal {
        inset-block-start: calc(var(--high) * 0.25);
        right: calc(var(--high) * 0.175);
        inline-size: calc(var(--high) * 0.5);
        block-size: calc(var(--high) * 0.5);
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-success);
      }

      .wrong .seal {
        inset-block-start: -0.625rem;
        right: -0.625rem;
        inline-size: 1.625rem;
        block-size: 1.625rem;
        border: 0.125rem solid var(--dz-color-bg-default);
        background-color: var(--dz-color-text-danger);
        color: var(--dz-color-bg-default);
      }

      .seal .sign {
        inline-size: 70%;
        block-size: 70%;
      }

      @keyframes pop {
        from {
          opacity: 0;
          scale: 0.3;
        }
      }

      .code.is-wrong .box-of {
        border-color: var(--dz-color-text-danger);
        background-color: color-mix(in oklab, var(--dz-color-bg-danger) 60%, var(--dz-color-bg-default));
        color: var(--dz-color-text-danger);
      }

      :host(:disabled) .box-of {
        border-color: var(--dz-color-border-default);
        background-color: var(--dz-color-bg-disabled);
        color: var(--dz-color-text-disabled);
      }

      /* The real field lies over the boxes. Its own text is hidden, because the boxes show it. */
      input {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        padding: 0;
        border: 0;
        opacity: 0;
        /* Under 16 pixels an iPhone zooms in. */
        font-size: 1rem;
        cursor: text;
      }

      .said.right {
        color: var(--dz-color-text-success);
      }

      @media (prefers-reduced-motion: reduce) {
        .checking .box-of,
        .here.is-empty::after {
          animation: none;
        }

        .checking .box-of {
          opacity: 0.6;
        }
      }

      @media (forced-colors: active) {
        .plate {
          border: 0.0625rem solid;
        }

        .here {
          outline: 0.125rem solid Highlight;
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzOtp.prototype, "value", void 0);
__decorate([
    property({ type: Number })
], DzOtp.prototype, "length", void 0);
__decorate([
    property({ reflect: true })
], DzOtp.prototype, "state", void 0);
__decorate([
    property()
], DzOtp.prototype, "message", void 0);
__decorate([
    state()
], DzOtp.prototype, "active", void 0);
define('dz-otp', DzOtp);
