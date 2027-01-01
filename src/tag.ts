// <dz-tag>: a word people chose, such as a filter. It can be taken away.
import { LitElement, css, html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { sign } from './icons.js';
import { say } from './words.js';

export class DzTag extends LitElement {
  @property({ type: Boolean }) removable = false;

  /** It hides itself. The page removes it, or stops it with preventDefault(). */
  private leave(): void {
    if (this.dispatchEvent(new Event('remove', { bubbles: true, cancelable: true }))) this.hidden = true;
  }

  protected override render(): TemplateResult {
    return html`<span class="tag ${this.removable ? 'removable' : ''}" part="tag">
      <slot name="start"></slot><slot></slot>
      ${this.removable ? html`<button type="button" aria-label="${say(this, 'remove')} ${this.textContent?.trim()}" @click=${this.leave}>${sign('close')}</button>` : nothing}
    </span>`;
  }

  static override styles = [
    base,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .tag {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        min-block-size: 2rem;
        padding-inline: 0.75rem;
        border-radius: var(--dz-radius-medium);
        background-color: var(--dz-color-bg-neutral-hover);
        font-size: 0.875rem;
        font-weight: 500;
      }

      .removable {
        padding-inline-end: 0.25rem;
      }

      ::slotted(svg) {
        inline-size: 1rem;
        block-size: 1rem;
      }

      button {
        display: grid;
        place-items: center;
        inline-size: 1.5rem;
        block-size: 1.5rem;
        padding: 0;
        border: 0;
        border-radius: 0.375rem;
        background: none;
        color: var(--dz-color-text-muted);
        cursor: pointer;
        transition: background-color var(--dz-motion-duration-fast), color var(--dz-motion-duration-fast);
      }

      .sign {
        inline-size: 1rem;
        block-size: 1rem;
      }

      @media (hover: hover) {
        button:hover {
          background-color: var(--dz-color-bg-neutral-active);
          color: var(--dz-color-text-default);
        }
      }
    `,
  ];
}

define('dz-tag', DzTag);
