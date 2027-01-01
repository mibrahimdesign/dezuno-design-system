// <dz-card>: what belongs together, with a picture, a title and actions if they are there.
import { LitElement, css, html } from 'lit';
import type { TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { base, oneOf } from './base.js';
import { define } from './define.js';

const looks = ['plain', 'soft', 'outline'] as const;

export class DzCard extends LitElement {
  @property() look: (typeof looks)[number] = 'plain';

  /** The places that have something in them. */
  @state() private filled = new Set<string>();

  private note(event: Event): void {
    const slot = event.target as HTMLSlotElement;
    const filled = new Set(this.filled);
    if (slot.assignedNodes().length) filled.add(slot.name);
    else filled.delete(slot.name);
    this.filled = filled;
  }

  private place(name: string): TemplateResult {
    return html`<div class=${name} part=${name} ?hidden=${!this.filled.has(name)}><slot name=${name} @slotchange=${this.note}></slot></div>`;
  }

  protected override render(): TemplateResult {
    return html`<div class="card ${oneOf(looks, this.look)}" part="card">
      ${this.place('media')}
      <div class="body" part="body">
        <div class="head">${this.place('title')}${this.place('subtitle')}</div>
        <slot></slot>
        ${this.place('footer')}
      </div>
    </div>`;
  }

  static override styles = [
    base,
    css`
      :host {
        display: block;
      }

      [hidden] {
        display: none !important;
      }

      .card {
        display: flex;
        flex-direction: column;
        block-size: 100%;
        overflow: hidden;
        border: 0.0625rem solid transparent;
        border-radius: var(--dz-radius-2xlarge);
      }

      .outline {
        border-color: var(--dz-color-border-default);
        background-color: var(--dz-color-bg-default);
      }

      .soft {
        background-color: var(--dz-color-bg-subtle);
      }

      .body {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1.25rem;
        line-height: 1.6;
      }

      .plain .body {
        padding-inline: 0;
      }

      .plain .media {
        overflow: hidden;
        border-radius: var(--dz-radius-2xlarge);
      }

      ::slotted(:is([slot='title'], [slot='subtitle'], p)) {
        margin: 0;
      }

      ::slotted([slot='title']) {
        font-size: 1.125rem;
        font-weight: 600;
        line-height: 1.4;
      }

      ::slotted([slot='subtitle']) {
        color: var(--dz-color-text-muted);
        font-size: 0.875rem;
      }

      .media ::slotted(*) {
        display: block;
        inline-size: 100%;
      }

      .footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem;
        margin-block-start: auto;
        padding-block-start: 0.25rem;
      }
    `,
  ];
}

define('dz-card', DzCard);
