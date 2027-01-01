// <dz-input>: one line of text.
import { html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { base, oneOf, sizes } from './base.js';
import type { Size } from './base.js';
import { define } from './define.js';
import { Field, fieldStyles } from './field.js';

const types = ['text', 'email', 'password', 'search', 'tel', 'url', 'number'] as const;
export type InputType = (typeof types)[number];

export class DzInput extends Field {
  @property() value = '';
  @property() type: InputType = 'text';
  @property() placeholder = '';
  @property() autocomplete = '';
  @property() size: Size = 'medium';
  @property() pattern = '';
  @property({ type: Number }) minlength = 0;
  @property({ type: Number }) maxlength = 0;
  @property({ type: Boolean, reflect: true }) readonly = false;

  protected override formValue(): string {
    return this.value;
  }

  protected override startAgain(): void {
    this.value = this.getAttribute('value') ?? '';
  }

  private typed(event: Event): void {
    this.value = (event.target as HTMLInputElement).value;
    this.answered();
    this.tellForm();
  }

  /** Enter sends the form, as in a plain field. */
  private key(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.isComposing) this.form?.requestSubmit();
  }

  protected override render(): TemplateResult {
    return html`
      ${this.drawLabel('field')}
      <div class="box ${oneOf(sizes, this.size)} ${this.wrong ? 'is-wrong' : ''}" part="box">
        <slot name="start"></slot>
        <input
          id="field"
          part="field"
          type=${oneOf(types, this.type)}
          .value=${live(this.value)}
          placeholder=${this.placeholder || nothing}
          autocomplete=${(this.autocomplete || nothing) as 'on'}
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

  static override styles = [base, fieldStyles];
}

define('dz-input', DzInput);
