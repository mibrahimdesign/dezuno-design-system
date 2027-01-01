// <dz-spinner>: something is being fetched. Two quarter rings of the mark go around.
import { LitElement, css, html, svg } from 'lit';
import type { TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { base, oneOf } from './base.js';
import { define } from './define.js';
import { say } from './words.js';

const sizes = ['medium', 'small', 'large'] as const;

export class DzSpinner extends LitElement {
  @property() size: (typeof sizes)[number] = 'medium';
  @property() label = '';

  protected override render(): TemplateResult {
    return html`<span class="spinner ${oneOf(sizes, this.size)}" role="status" part="spinner">
      <span class="unseen">${this.label || say(this, 'loading')}</span><svg viewBox="-20 -20 40 40" aria-hidden="true">${svg`<path d="M0 -15A15 15 0 0 1 15 0" /><path class="far" d="M0 15A15 15 0 0 1 -15 0" />`}</svg>
    </span>`;
  }

  static override styles = [
    base,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .spinner {
        display: inline-flex;
        inline-size: var(--box);
        block-size: var(--box);
        color: var(--dz-color-text-brand);
      }

      .small {
        --box: 1.25rem;
      }

      .medium {
        --box: 2rem;
      }

      .large {
        --box: 3.25rem;
      }

      svg {
        inline-size: 100%;
        block-size: 100%;
        fill: none;
        stroke: currentColor;
        stroke-width: 6;
        animation: turn 1s linear infinite;
      }

      .far {
        opacity: 0.45;
      }

      @keyframes turn {
        to {
          rotate: 1turn;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        svg {
          animation: fade 2s ease-in-out infinite;
        }
      }

      @keyframes fade {
        50% {
          opacity: 0.4;
        }
      }
    `,
  ];
}

define('dz-spinner', DzSpinner);
