// <dz-select>: one choice from a list. It holds <dz-option> tags and opens the list of the device, so it is at home on a phone.
import { LitElement, css, html, nothing } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { base, bowl, oneOf, sizes } from './base.js';
import type { Size } from './base.js';
import { define } from './define.js';
import { Field, fieldStyles } from './field.js';
import { sign } from './icons.js';

/** One choice. It is never shown itself: the select copies it into the list of the device. */
export class DzOption extends LitElement {
  @property({ reflect: true }) value = '';
  @property({ type: Boolean, reflect: true }) disabled = false;

  static override styles = css`
    :host {
      display: none;
    }
  `;
}

export class DzSelect extends Field {
  @property() value = '';
  /** Shown until something is chosen. */
  @property() placeholder = '';
  @property() size: Size = 'medium';

  private readonly watch = new MutationObserver(() => this.requestUpdate());

  override connectedCallback(): void {
    super.connectedCallback();
    this.watch.observe(this, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['value', 'disabled'] });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.watch.disconnect();
  }

  protected override formValue(): string {
    return this.value;
  }

  protected override startAgain(): void {
    this.value = this.getAttribute('value') ?? '';
  }

  private chosen(event: Event): void {
    this.value = (event.target as HTMLSelectElement).value;
    this.answered();
    this.tellForm();
    this.pass(event);
  }

  /** The options of the page are copied into the native field. */
  protected override updated(changed: PropertyValues): void {
    const control = this.control as HTMLSelectElement | null;
    if (control) {
      const own = [...this.querySelectorAll<DzOption>('dz-option')].map((choice) => {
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
      if (control.selectedIndex < 0) control.selectedIndex = 0;
      if (this.value !== control.value) this.value = control.value;
    }
    super.updated(changed);
  }

  protected override render(): TemplateResult {
    return html`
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

  static override styles = [
    base,
    bowl,
    fieldStyles,
    css`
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
  ];
}

define('dz-option', DzOption);
define('dz-select', DzSelect);
