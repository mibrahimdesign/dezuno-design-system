var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-select>: one choice from a list. It holds <dz-option> tags and opens the list of the device, so it is at home on a phone.
import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { base, bowl, oneOf, sizes } from './base.js';
import { define } from './define.js';
import { Field, fieldStyles } from './field.js';
import { sign } from './icons.js';
/** One choice. It is never shown itself: the select copies it into the list of the device. */
export class DzOption extends LitElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.disabled = false;
    }
    static { this.styles = css `
    :host {
      display: none;
    }
  `; }
}
__decorate([
    property({ reflect: true })
], DzOption.prototype, "value", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], DzOption.prototype, "disabled", void 0);
export class DzSelect extends Field {
    constructor() {
        super(...arguments);
        this.value = '';
        /** Shown until something is chosen. */
        this.placeholder = '';
        this.size = 'medium';
        this.watch = new MutationObserver(() => this.requestUpdate());
    }
    connectedCallback() {
        super.connectedCallback();
        this.watch.observe(this, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['value', 'disabled'] });
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this.watch.disconnect();
    }
    formValue() {
        return this.value;
    }
    startAgain() {
        this.value = this.getAttribute('value') ?? '';
    }
    chosen(event) {
        this.value = event.target.value;
        this.answered();
        this.tellForm();
        this.pass(event);
    }
    /** The options of the page are copied into the native field. */
    updated(changed) {
        const control = this.control;
        if (control) {
            const own = [...this.querySelectorAll('dz-option')].map((choice) => {
                const option = new Option(choice.textContent?.trim(), choice.getAttribute('value') ?? '');
                option.disabled = choice.hasAttribute('disabled');
                return option;
            });
            const first = new Option(this.placeholder, '');
            first.disabled = this.required;
            first.hidden = this.required;
            control.replaceChildren(...(this.placeholder ? [first] : []), ...own);
            control.value = this.value;
            // A value that no option has: the list shows its first option, and that is what the form sends.
            if (control.selectedIndex < 0)
                control.selectedIndex = 0;
            if (this.value !== control.value)
                this.value = control.value;
        }
        super.updated(changed);
    }
    render() {
        return html `
      ${this.drawLabel('field')}
      <div class="box ${oneOf(sizes, this.size)} ${this.wrong ? 'is-wrong' : ''} ${this.value ? '' : 'is-empty'}" part="box">
        <slot name="start"></slot>
        <select
          id="field"
          part="field"
          ?required=${this.required}
          ?disabled=${this.off}
          aria-invalid=${this.wrong ? 'true' : nothing}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @change=${this.chosen}
        ></select>
        <span class="bowl">${sign('down')}</span>
      </div>
      ${this.drawNote()}
    `;
    }
    static { this.styles = [
        base,
        bowl,
        fieldStyles,
        css `
      .box {
        position: relative;
        padding-inline: 0;
      }

      ::slotted([slot='start']) {
        margin-inline-start: 0.875rem;
      }

      .box select {
        appearance: none;
        min-block-size: calc(var(--height) - 0.125rem);
        padding-inline: 0.875rem calc(var(--height) + 0.25rem);
        border-radius: inherit;
        text-overflow: ellipsis;
        cursor: pointer;
      }

      .is-empty select {
        color: var(--dz-color-text-muted);
      }

      option {
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-default);
      }

      /* The piece that opens it. */
      .bowl {
        --tall: calc(var(--height) - 0.5rem);
        position: absolute;
        inset-inline-end: 0.1875rem;
        background-color: var(--dz-color-bg-neutral-hover);
        pointer-events: none;
        transition: background-color var(--dz-motion-duration-fast);
      }

      .down {
        inline-size: 1.125rem;
        block-size: 1.125rem;
      }

      @media (hover: hover) {
        .box:hover .bowl {
          background-color: var(--dz-color-bg-neutral-active);
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzSelect.prototype, "value", void 0);
__decorate([
    property()
], DzSelect.prototype, "placeholder", void 0);
__decorate([
    property()
], DzSelect.prototype, "size", void 0);
define('dz-option', DzOption);
define('dz-select', DzSelect);
