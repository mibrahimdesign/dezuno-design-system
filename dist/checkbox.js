var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-checkbox>: a yes or no, or one of several.
import { css } from 'lit';
import { html } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { CheckField, checkStyles } from './check-field.js';
import { define } from './define.js';
import { fieldStyles } from './field.js';
import { sign } from './icons.js';
export class DzCheckbox extends CheckField {
    constructor() {
        super(...arguments);
        /** Some, but not all, of what it stands for. */
        this.indeterminate = false;
    }
    changed(event) {
        this.indeterminate = false;
        super.changed(event);
    }
    render() {
        return this.drawCheck('', html `<span class="square">${sign(this.indeterminate ? 'minus' : 'check')}</span>`, this.indeterminate);
    }
    static { this.styles = [
        base,
        fieldStyles,
        checkStyles,
        css `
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
    ]; }
}
__decorate([
    property({ type: Boolean })
], DzCheckbox.prototype, "indeterminate", void 0);
define('dz-checkbox', DzCheckbox);
