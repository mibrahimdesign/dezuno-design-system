var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-input>: one line of text.
import { html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { base, oneOf, sizes } from './base.js';
import { define } from './define.js';
import { Field, fieldStyles } from './field.js';
const types = ['text', 'email', 'password', 'search', 'tel', 'url', 'number'];
export class DzInput extends Field {
    constructor() {
        super(...arguments);
        this.value = '';
        this.type = 'text';
        this.placeholder = '';
        this.autocomplete = '';
        this.size = 'medium';
        this.pattern = '';
        this.minlength = 0;
        this.maxlength = 0;
        this.readonly = false;
    }
    formValue() {
        return this.value;
    }
    startAgain() {
        this.value = this.getAttribute('value') ?? '';
    }
    typed(event) {
        this.value = event.target.value;
        this.answered();
        this.tellForm();
    }
    /** Enter sends the form, as in a plain field. */
    key(event) {
        if (event.key === 'Enter' && !event.isComposing)
            this.form?.requestSubmit();
    }
    render() {
        return html `
      ${this.drawLabel('field')}
      <div class="box ${oneOf(sizes, this.size)} ${this.wrong ? 'is-wrong' : ''}" part="box">
        <slot name="start"></slot>
        <input
          id="field"
          part="field"
          type=${oneOf(types, this.type)}
          .value=${live(this.value)}
          placeholder=${this.placeholder || nothing}
          autocomplete=${(this.autocomplete || nothing)}
          pattern=${this.pattern || nothing}
          minlength=${this.minlength || nothing}
          maxlength=${this.maxlength || nothing}
          ?required=${this.required}
          ?disabled=${this.off}
          ?readonly=${this.readonly}
          aria-invalid=${this.wrong ? 'true' : nothing}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @input=${this.typed}
          @change=${this.pass}
          @keydown=${this.key}
        />
        <slot name="end"></slot>
      </div>
      ${this.drawNote()}
    `;
    }
    static { this.styles = [base, fieldStyles]; }
}
__decorate([
    property()
], DzInput.prototype, "value", void 0);
__decorate([
    property()
], DzInput.prototype, "type", void 0);
__decorate([
    property()
], DzInput.prototype, "placeholder", void 0);
__decorate([
    property()
], DzInput.prototype, "autocomplete", void 0);
__decorate([
    property()
], DzInput.prototype, "size", void 0);
__decorate([
    property()
], DzInput.prototype, "pattern", void 0);
__decorate([
    property({ type: Number })
], DzInput.prototype, "minlength", void 0);
__decorate([
    property({ type: Number })
], DzInput.prototype, "maxlength", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], DzInput.prototype, "readonly", void 0);
define('dz-input', DzInput);
