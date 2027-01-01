// <dz-badge>: a short state or count beside something.
import { LitElement, css, html } from 'lit';
import type { TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { base, oneOf, tones } from './base.js';
import { define } from './define.js';

const variants = ['neutral', 'primary', 'info', 'success', 'warning', 'error'] as const;
const looks = ['light', 'solid'] as const;
export type BadgeVariant = (typeof variants)[number];

export class DzBadge extends LitElement {
  @property() variant: BadgeVariant = 'neutral';
  @property() look: (typeof looks)[number] = 'light';

  protected override render(): TemplateResult {
    return html`<span class="badge ${oneOf(variants, this.variant)} ${oneOf(looks, this.look)}" part="badge"><slot></slot></span>`;
  }

  static override styles = [
    base,
    tones,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        min-block-size: 1.625rem;
        padding-inline: 0.625rem;
        border-radius: var(--dz-radius-full);
        background-color: var(--soft);
        color: var(--ink);
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.3;
        font-variant-numeric: tabular-nums;
      }

      .primary {
        --soft: var(--dz-color-bg-brand-soft);
        --ink: var(--dz-color-text-brand);
        --fill: var(--dz-color-bg-brand);
        --on: var(--dz-color-text-on-brand);
      }

      .solid {
        background-color: var(--fill);
        color: var(--on);
      }
    `,
  ];
}

define('dz-badge', DzBadge);
