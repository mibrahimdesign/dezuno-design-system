// <dz-switch>: turns something on or off at once.
import { css, html } from 'lit';
import type { TemplateResult } from 'lit';
import { base } from './base.js';
import { CheckField, checkStyles } from './check-field.js';
import { define } from './define.js';
import { fieldStyles } from './field.js';

export class DzSwitch extends CheckField {
  protected override render(): TemplateResult {
    return this.drawCheck('switch', html`<span class="track"><span class="knob"></span></span>`);
  }

  static override styles = [
    base,
    fieldStyles,
    checkStyles,
    css`
      .track {
        position: relative;
        inline-size: 2.75rem;
        block-size: 1.625rem;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-border-strong);
        transition: background-color var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      .knob {
        position: absolute;
        inset-block: 0.1875rem;
        inset-inline-start: 0.1875rem;
        inline-size: 1.25rem;
        border-radius: var(--dz-radius-full);
        background-color: #ffffff;
        transition: inset-inline-start var(--dz-motion-duration-normal) var(--dz-motion-easing-lively), inline-size var(--dz-motion-duration-fast);
      }

      :checked + .track {
        background-color: var(--dz-color-bg-brand);
      }

      :checked + .track .knob {
        inset-inline-start: 1.3125rem;
        background-color: var(--dz-color-text-on-brand);
      }

      /* Held down, the knob leans to where it will go. */
      .row:active :enabled + .track .knob {
        inline-size: 1.5rem;
      }

      .row:active :enabled:checked + .track .knob {
        inset-inline-start: 1.0625rem;
      }

      .is-wrong .track {
        outline: 0.125rem solid var(--dz-color-text-danger);
        outline-offset: 0.125rem;
      }

      :disabled + .track {
        opacity: 0.45;
      }

      @media (forced-colors: active) {
        .track {
          border: 0.0625rem solid ButtonText;
        }

        .knob {
          background-color: ButtonText;
        }
      }
    `,
  ];
}

define('dz-switch', DzSwitch);
