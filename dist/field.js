var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// What every field shares: its place in the form, its label, and its help and error.
import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { sign } from './icons.js';
import { say } from './words.js';
export class Field extends LitElement {
    static { this.formAssociated = true; }
    static { this.shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true }; }
    constructor() {
        super();
        this.label = '';
        this.help = '';
        /** Set by the page, for example after the server answered. */
        this.error = '';
        this.name = '';
        this.required = false;
        this.disabled = false;
        /** What the browser says after a form was sent with this field wrong. */
        this.refusal = '';
        this.internals = this.attachInternals();
        /** Our own message takes the place of the bubble of the browser, and the first wrong field gets the focus. */
        this.showRefusal = (event) => {
            event.preventDefault();
            this.refusal = this.internals.validationMessage;
            const first = this.form?.querySelector(':invalid:not(fieldset)');
            if (!first || first === this)
                this.focus();
        };
        this.addEventListener('invalid', this.showRefusal);
    }
    get form() {
        return this.internals.form;
    }
    get validity() {
        return this.internals.validity;
    }
    checkValidity() {
        return this.internals.checkValidity();
    }
    reportValidity() {
        return this.internals.reportValidity();
    }
    /** The native field inside. */
    get control() {
        return this.renderRoot.querySelector('input, textarea, select');
    }
    focus(options) {
        this.control?.focus(options);
    }
    /** Switched off by itself or by the fieldset around it. */
    get off() {
        return this.disabled || this.matches(':disabled');
    }
    formDisabledCallback() {
        // Our own disabled attribute calls this too, in the middle of an update, where a request is lost.
        queueMicrotask(() => this.requestUpdate());
    }
    formResetCallback() {
        this.startAgain();
        this.refusal = '';
    }
    updated(_changed) {
        this.tellForm();
    }
    tellForm() {
        const { control } = this;
        this.internals.setFormValue(this.formValue(), null);
        if (!control)
            return;
        if (this.error)
            this.internals.setValidity({ customError: true }, this.error, control);
        else if (control.validity.valid)
            this.internals.setValidity({});
        else
            this.internals.setValidity(control.validity, this.reason(control), control);
        if (this.validity.valid)
            this.refusal = '';
    }
    /** The usual faults in the language of the page. The browser knows the rest. */
    reason({ type, validity, validationMessage }) {
        if (validity.valueMissing)
            return say(this, type === 'select-one' ? 'choose' : 'missing');
        if (validity.typeMismatch && type === 'email')
            return say(this, 'email');
        if (validity.typeMismatch && type === 'url')
            return say(this, 'url');
        return validationMessage;
    }
    answered() {
        this.refusal = '';
    }
    /** `change` does not leave a shadow root by itself. */
    pass(event) {
        if (!event.composed)
            this.dispatchEvent(new Event(event.type, { bubbles: true }));
    }
    get wrong() {
        return this.error || this.refusal;
    }
    drawLabel(target) {
        if (!this.label)
            return nothing;
        return html `<label class="label" part="label" for=${target}>${this.label}${this.required ? html `<span class="star" aria-hidden="true">*</span>` : nothing}</label>`;
    }
    /** One line under the field. The error takes the place of the help. */
    drawNote() {
        const { wrong } = this;
        return html `<div class="note ${wrong ? 'is-wrong' : ''}" id="note" part="note" aria-live="polite" ?hidden=${!wrong && !this.help}>
      ${wrong ? sign('warning') : nothing}<span>${wrong || this.help}</span>
    </div>`;
    }
    /** A field without a visible label takes its name from `aria-label` on the tag. */
    get spokenName() {
        return (!this.label && this.ariaLabel) || nothing;
    }
    get spokenRequired() {
        return say(this, 'required');
    }
}
__decorate([
    property()
], Field.prototype, "label", void 0);
__decorate([
    property()
], Field.prototype, "help", void 0);
__decorate([
    property()
], Field.prototype, "error", void 0);
__decorate([
    property({ reflect: true })
], Field.prototype, "name", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], Field.prototype, "required", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], Field.prototype, "disabled", void 0);
__decorate([
    state()
], Field.prototype, "refusal", void 0);
export const fieldStyles = css `
  :host {
    display: block;
  }

  .label {
    display: inline-block;
    margin-block-end: 0.375rem;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.6;
  }

  .star {
    margin-inline-start: 0.25rem;
    color: var(--dz-color-text-danger);
  }

  .note {
    display: flex;
    align-items: flex-start;
    gap: 0.25rem;
    margin-block-start: 0.375rem;
    font-size: 0.875rem;
    line-height: 1.6;
    color: var(--dz-color-text-muted);
  }

  .note[hidden] {
    display: none;
  }

  .note .sign {
    flex: none;
    inline-size: 1.125rem;
    block-size: 1.375rem;
  }

  .note.is-wrong {
    color: var(--dz-color-text-danger);
    animation: notice var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
  }

  @keyframes notice {
    from {
      opacity: 0;
      translate: 0 -0.25rem;
    }
  }

  /* The box that is filled in, and its states. */
  .box {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    min-block-size: var(--height);
    padding-inline: 0.875rem;
    border: 0.0625rem solid var(--dz-color-border-strong);
    border-radius: var(--dz-radius-large);
    background-color: var(--dz-color-bg-default);
    font-size: 1rem;
    transition:
      border-color var(--dz-motion-duration-fast) var(--dz-motion-easing-standard),
      box-shadow var(--dz-motion-duration-fast) var(--dz-motion-easing-standard);
  }

  .small {
    --height: var(--dz-size-control-small);
  }

  .medium {
    --height: var(--dz-size-control-medium);
  }

  .large {
    --height: var(--dz-size-control-large);
  }

  .box.small {
    font-size: 0.875rem;
  }

  .box:focus-within {
    border-color: var(--dz-color-border-focus);
    box-shadow: 0 0 0 0.1875rem color-mix(in oklab, var(--dz-color-border-focus) 24%, transparent);
  }

  .box.is-wrong {
    border-color: var(--dz-color-text-danger);
  }

  .box.is-wrong:focus-within {
    box-shadow: 0 0 0 0.1875rem color-mix(in oklab, var(--dz-color-text-danger) 24%, transparent);
  }

  .box :is(input, textarea, select) {
    flex: 1;
    min-inline-size: 0;
    inline-size: 100%;
    padding: 0;
    border: 0;
    outline: 0;
    background: none;
    line-height: 1.5;
  }

  ::placeholder {
    color: var(--dz-color-text-muted);
    opacity: 1;
  }

  ::slotted(svg) {
    flex: none;
    inline-size: 1.25rem;
    block-size: 1.25rem;
    color: var(--dz-color-text-muted);
  }

  :host(:disabled) {
    color: var(--dz-color-text-disabled);
  }

  :host(:disabled) .box {
    border-color: var(--dz-color-border-default);
    background-color: var(--dz-color-bg-disabled);
  }

  :host(:disabled) :is(input, textarea, select, label) {
    cursor: not-allowed;
  }

  /* An old iPhone zooms into a field with small letters. */
  @media (pointer: coarse) {
    .box.small {
      font-size: 1rem;
    }
  }

  @media (forced-colors: active) {
    .box:focus-within {
      outline: 0.125rem solid Highlight;
    }
  }
`;
