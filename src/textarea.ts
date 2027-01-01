// <dz-textarea>: more than one line of text. It grows with what is written.
import { css, html, nothing } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { base } from './base.js';
import { define } from './define.js';
import { Field, fieldStyles } from './field.js';

export class DzTextarea extends Field {
  @property() value = '';
  @property() placeholder = '';
  @property({ type: Number }) rows = 3;
  @property({ type: Number }) maxlength = 0;
  @property({ type: Boolean, reflect: true }) readonly = false;

  protected override formValue(): string {
    return this.value;
  }

  protected override startAgain(): void {
    this.value = this.getAttribute('value') ?? '';
  }

  protected override updated(changed: PropertyValues): void {
    super.updated(changed);
    this.control?.style.setProperty('--rows', String(Math.max(1, this.rows || 3)));
    this.grow();
  }

  /** Firefox and older Safari do not know field-sizing, so the height is measured there. */
  private grow(): void {
    const { control } = this;
    if (!control || CSS.supports('field-sizing', 'content')) return;
    control.style.setProperty('block-size', 'auto');
    control.style.setProperty('block-size', `${control.scrollHeight / parseFloat(getComputedStyle(document.documentElement).fontSize)}rem`);
  }

  private typed(event: Event): void {
    this.value = (event.target as HTMLTextAreaElement).value;
    this.answered();
    this.tellForm();
    this.grow();
  }

  protected override render(): TemplateResult {
    return html`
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

  static override styles = [
    base,
    fieldStyles,
    css`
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
  ];
}

define('dz-textarea', DzTextarea);
