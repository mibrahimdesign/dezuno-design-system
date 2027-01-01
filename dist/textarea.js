var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-textarea>: more than one line of text. It grows with what is written.
import { css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { base } from './base.js';
import { define } from './define.js';
import { Field, fieldStyles } from './field.js';
export class DzTextarea extends Field {
    constructor() {
        super(...arguments);
        this.value = '';
        this.placeholder = '';
        this.rows = 3;
        this.maxlength = 0;
        this.readonly = false;
    }
    formValue() {
        return this.value;
    }
    startAgain() {
        this.value = this.getAttribute('value') ?? '';
    }
    updated(changed) {
        super.updated(changed);
        this.control?.style.setProperty('--rows', String(Math.max(1, this.rows || 3)));
        this.grow();
    }
    /** Firefox and older Safari do not know field-sizing, so the height is measured there. */
    grow() {
        const { control } = this;
        if (!control || CSS.supports('field-sizing', 'content'))
            return;
        control.style.setProperty('block-size', 'auto');
        control.style.setProperty('block-size', `${control.scrollHeight / parseFloat(getComputedStyle(document.documentElement).fontSize)}rem`);
    }
    typed(event) {
        this.value = event.target.value;
        this.answered();
        this.tellForm();
        this.grow();
    }
    render() {
        return html `
      ${this.drawLabel('field')}
      <div class="box medium ${this.wrong ? 'is-wrong' : ''}" part="box">
        <textarea
          id="field"
          part="field"
          rows=${Math.max(1, this.rows || 3)}
          .value=${live(this.value)}
          placeholder=${this.placeholder || nothing}
          maxlength=${this.maxlength || nothing}
          ?required=${this.required}
          ?disabled=${this.off}
          ?readonly=${this.readonly}
          aria-invalid=${this.wrong ? 'true' : nothing}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @input=${this.typed}
          @change=${this.pass}
        ></textarea>
      </div>
      ${this.drawNote()}
    `;
    }
    static { this.styles = [
        base,
        fieldStyles,
        css `
      .box {
        padding-block: 0.5rem;
      }

      textarea {
        display: block;
        min-block-size: calc(var(--rows, 3) * 1.5em);
        max-block-size: 20rem;
        field-sizing: content;
        resize: none;
      }
    `,
    ]; }
}
__decorate([
    property()
], DzTextarea.prototype, "value", void 0);
__decorate([
    property()
], DzTextarea.prototype, "placeholder", void 0);
__decorate([
    property({ type: Number })
], DzTextarea.prototype, "rows", void 0);
__decorate([
    property({ type: Number })
], DzTextarea.prototype, "maxlength", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], DzTextarea.prototype, "readonly", void 0);
define('dz-textarea', DzTextarea);
