var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// What a checkbox and a switch share: on or off, and the words beside it.
import { css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { Field } from './field.js';
export class CheckField extends Field {
    constructor() {
        super(...arguments);
        this.checked = false;
        this.value = 'on';
    }
    formValue() {
        return this.checked ? this.value : null;
    }
    startAgain() {
        this.checked = this.hasAttribute('checked');
    }
    changed(event) {
        this.checked = event.target.checked;
        this.answered();
        this.pass(event);
    }
    /** `role` is "switch" for a switch. The drawing lies over the native box, which keeps the keyboard and the screen reader. */
    drawCheck(role, drawing, mixed = false) {
        return html `
      <label class="row" part="row">
        <span class="mark ${this.wrong ? 'is-wrong' : ''}" part="mark">
          <input
            type="checkbox"
            role=${(role || nothing)}
            .checked=${live(this.checked)}
            .indeterminate=${live(mixed)}
            ?required=${this.required}
            ?disabled=${this.off}
            aria-label=${this.label || nothing}
            aria-invalid=${this.wrong ? 'true' : nothing}
            aria-describedby="note"
            @change=${this.changed}
          />
          ${drawing}
        </span>
        <span class="text"><slot></slot></span>
      </label>
      ${this.drawNote()}
    `;
    }
}
__decorate([
    property({ type: Boolean })
], CheckField.prototype, "checked", void 0);
__decorate([
    property()
], CheckField.prototype, "value", void 0);
export const checkStyles = css `
  :host {
    display: block;
    inline-size: fit-content;
  }

  .row {
    display: flex;
    align-items: flex-start;
    gap: 0.625rem;
    min-block-size: 1.5rem;
    font-size: 1rem;
    line-height: 1.6;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .mark {
    position: relative;
    display: inline-flex;
    flex: none;
  }

  /* As large as a finger needs, without moving anything. */
  input {
    position: absolute;
    z-index: 1;
    inset: -0.625rem;
    inline-size: auto;
    min-inline-size: calc(100% + 1.25rem);
    min-block-size: calc(100% + 1.25rem);
    opacity: 0;
    cursor: inherit;
  }

  input:focus-visible + * {
    outline: 0.125rem solid var(--dz-color-border-focus);
    outline-offset: 0.125rem;
  }

  .note {
    margin-block-start: 0.125rem;
  }

  :host(:disabled) .row {
    color: var(--dz-color-text-muted);
    cursor: not-allowed;
  }
`;
