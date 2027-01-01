// <dz-progress>: how far something is, or that it is still going.
import { LitElement, css, html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { numberText } from './number.js';

export class DzProgress extends LitElement {
  @property({ type: Number }) value = 0;
  @property() label = '';
  /** Nobody knows how long it takes. */
  @property({ type: Boolean }) indeterminate = false;

  private get percent(): number {
    return Math.min(100, Math.max(0, this.value || 0));
  }

  protected override updated(): void {
    this.renderRoot.querySelector<HTMLElement>('.line')?.style.setProperty('--part', `${this.percent}%`);
  }

  protected override render(): TemplateResult {
    return html`
      ${this.label
        ? html`<div class="head"><span id="name">${this.label}</span>${this.indeterminate ? nothing : html`<span class="value" aria-hidden="true">${numberText(this, Math.round(this.percent), 'percent', '')}</span>`}</div>`
        : nothing}
      <div
        class="line ${this.indeterminate ? 'going' : ''}"
        part="line"
        role="progressbar"
        aria-labelledby=${this.label ? 'name' : nothing}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate ? nothing : this.percent}
      ><span class="done"></span></div>
    `;
  }

  static override styles = [
    base,
    css`
      :host {
        display: block;
      }

      .head {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        margin-block-end: 0.5rem;
        font-size: 0.875rem;
        font-weight: 600;
      }

      .value {
        font-variant-numeric: tabular-nums;
      }

      .line {
        --part: 0%;
        position: relative;
        block-size: 0.5rem;
        overflow: hidden;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-bg-neutral-active);
      }

      .done {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        inline-size: var(--part);
        border-radius: inherit;
        background-color: var(--dz-color-bg-brand);
        transition: inline-size var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      .going .done {
        inline-size: 34%;
        animation: go 1.5s ease-in-out infinite;
      }

      @keyframes go {
        from {
          inset-inline-start: -36%;
        }

        to {
          inset-inline-start: 102%;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .going .done {
          animation-duration: 6s;
        }
      }

      @media (forced-colors: active) {
        .line {
          border: 0.0625rem solid;
        }

        .done {
          background-color: Highlight;
        }
      }
    `,
  ];
}

define('dz-progress', DzProgress);
