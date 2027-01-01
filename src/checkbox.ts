// <dz-checkbox>: a yes or no, or one of several.
import { css } from 'lit';
import type { TemplateResult } from 'lit';
import { html } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { CheckField, checkStyles } from './check-field.js';
import { define } from './define.js';
import { fieldStyles } from './field.js';
import { sign } from './icons.js';

export class DzCheckbox extends CheckField {
  /** Some, but not all, of what it stands for. */
  @property({ type: Boolean }) indeterminate = false;

  protected override changed(event: Event): void {
    this.indeterminate = false;
    super.changed(event);
  }

  protected override render(): TemplateResult {
    return this.drawCheck('', html`<span class="square">${sign(this.indeterminate ? 'minus' : 'check')}</span>`, this.indeterminate);
  }

  static override styles = [
    base,
    fieldStyles,
    checkStyles,
    css`
      .square {
        display: grid;
        place-items: center;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        margin-block: 0.1875rem;
        border: 0.09375rem solid var(--dz-color-border-strong);
        border-radius: 0.375rem;
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-on-brand);
        transition: background-color var(--dz-motion-duration-fast), border-color var(--dz-motion-duration-fast);
      }

      .sign {
        inline-size: 1rem;
        block-size: 1rem;
        stroke-width: 3;
        stroke-dasharray: 24;
        stroke-dashoffset: 24;
        transition: stroke-dashoffset var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      :is(:checked, :indeterminate) + .square {
        border-color: var(--dz-color-bg-brand);
        background-color: var(--dz-color-bg-brand);
      }

      :is(:checked, :indeterminate) + .square .sign {
        stroke-dashoffset: 0;
      }

      .is-wrong .square {
        border-color: var(--dz-color-text-danger);
      }

      :disabled + .square {
        opacity: 0.55;
      }

      @media (hover: hover) {
        .row:hover :enabled + .square {
          border-color: var(--dz-color-bg-brand);
        }
      }

      @media (forced-colors: active) {
        :is(:checked, :indeterminate) + .square {
          background-color: Highlight;
        }
      }
    `,
  ];
}

define('dz-checkbox', DzCheckbox);
