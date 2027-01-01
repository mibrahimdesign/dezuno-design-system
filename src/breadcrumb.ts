// <dz-breadcrumb>: where a page stands in the site. It holds plain links, and the last one is the page itself.
import { LitElement, css, html } from 'lit';
import type { TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { say } from './words.js';

export class DzBreadcrumb extends LitElement {
  @property() label = '';

  private mark(): void {
    const links = [...this.children];
    links.forEach((link, index) => {
      if (index === links.length - 1) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  protected override render(): TemplateResult {
    return html`<nav aria-label=${this.label || say(this, 'path')} part="nav"><slot @slotchange=${this.mark}></slot></nav>`;
  }

  static override styles = [
    base,
    css`
      :host {
        display: block;
      }

      nav {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        font-size: 0.9375rem;
        line-height: 1.5;
      }

      ::slotted(*) {
        display: inline-flex;
        align-items: center;
        min-block-size: 2rem;
        color: var(--dz-color-text-muted) !important;
        text-decoration: none !important;
        text-underline-offset: 0.25rem;
      }

      ::slotted(:not(:last-child))::after {
        content: "";
        inline-size: 0.3125rem;
        block-size: 0.5rem;
        margin-inline: 0.625rem;
        border-start-end-radius: 0.25rem;
        border-end-end-radius: 0.25rem;
        background-color: var(--dz-color-border-strong);
      }

      ::slotted(:last-child) {
        font-weight: 500;
        color: var(--dz-color-text-default) !important;
      }

      @media (hover: hover) {
        ::slotted(:hover:not(:last-child)) {
          color: var(--dz-color-text-brand) !important;
          text-decoration: underline !important;
        }
      }
    `,
  ];
}

define('dz-breadcrumb', DzBreadcrumb);
