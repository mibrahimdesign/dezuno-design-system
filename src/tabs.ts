// <dz-tabs> with <dz-tab> and <dz-tab-panel> inside: parts of one page, one at a time. A tab and its panel have the same value.
import { LitElement, css, html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { base, nextId } from './base.js';
import { define } from './define.js';
import { glide } from './glide.js';
import { placeAfter } from './keys.js';

export class DzTab extends LitElement {
  @property({ reflect: true }) value = '';
  @property({ type: Boolean, reflect: true }) disabled = false;

  override connectedCallback(): void {
    super.connectedCallback();
    this.slot = 'tab';
    this.setAttribute('role', 'tab');
    this.id ||= nextId('tab');
  }

  protected override updated(): void {
    if (this.disabled) this.setAttribute('aria-disabled', 'true');
    else this.removeAttribute('aria-disabled');
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }

  static override styles = [
    base,
    css`
      :host {
        display: inline-flex;
        flex: none;
        align-items: center;
        gap: 0.5rem;
        min-block-size: 2.75rem;
        border-radius: var(--dz-radius-small);
        font-size: 1rem;
        font-weight: 500;
        white-space: nowrap;
        color: var(--dz-color-text-muted);
        cursor: pointer;
        transition: color var(--dz-motion-duration-fast);
      }

      :host([aria-selected='true']) {
        color: var(--dz-color-text-brand);
      }

      :host([disabled]) {
        opacity: 0.5;
        cursor: not-allowed;
      }

      :host(:focus-visible) {
        outline: 0.125rem solid var(--dz-color-border-focus);
        outline-offset: -0.125rem;
      }

      @media (hover: hover) {
        :host(:hover:not([disabled], [aria-selected='true'])) {
          color: var(--dz-color-text-default);
        }
      }
    `,
  ];
}

export class DzTabPanel extends LitElement {
  @property({ reflect: true }) value = '';

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'tabpanel');
    this.id ||= nextId('panel');
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }

  static override styles = [
    base,
    css`
      :host {
        display: block;
        padding-block-start: 1.25rem;
        animation: come var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      @keyframes come {
        from {
          opacity: 0;
          translate: 0 0.375rem;
        }
      }
    `,
  ];
}

export class DzTabs extends LitElement {
  @property() value = '';
  @property() label = '';

  private readonly measure = new ResizeObserver(() => this.move());

  override connectedCallback(): void {
    super.connectedCallback();
    this.measure.observe(this);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.measure.disconnect();
  }

  /** Only its own, not those of tabs inside a panel. */
  private own<T extends HTMLElement>(tag: string): T[] {
    return [...this.children].filter((child) => child.localName === tag) as T[];
  }

  private get open(): DzTab | undefined {
    const tabs = this.own<DzTab>('dz-tab');
    return tabs.find((tab) => tab.value === this.value) ?? tabs.find((tab) => !tab.disabled);
  }

  private choose(tab: DzTab | undefined): void {
    if (!tab || tab.disabled || tab === this.open) return;
    this.value = tab.value;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private key(event: KeyboardEvent): void {
    const tabs = this.own<DzTab>('dz-tab').filter((tab) => !tab.disabled);
    const now = tabs.indexOf((event.target as Element).closest('dz-tab') as DzTab);
    const next = tabs[placeAfter(event, now, tabs.length, 'row', this)];
    if (!next) return;
    event.preventDefault();
    next.focus();
    next.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    this.choose(next);
  }

  private move(): void {
    glide(this.renderRoot.querySelector('.mark'), this.open);
  }

  private show(): void {
    const { open } = this;
    const panels = this.own<DzTabPanel>('dz-tab-panel');
    for (const tab of this.own<DzTab>('dz-tab')) {
      const panel = panels.find((item) => item.value === tab.value);
      tab.setAttribute('aria-selected', String(tab === open));
      tab.tabIndex = tab === open ? 0 : -1;
      // Its width changes when the letters arrive.
      this.measure.observe(tab);
      if (panel) {
        tab.setAttribute('aria-controls', panel.id);
        panel.setAttribute('aria-labelledby', tab.id);
        panel.hidden = tab !== open;
      }
    }
    this.move();
  }

  protected override updated(): void {
    this.show();
  }

  protected override render(): TemplateResult {
    return html`
      <div class="row" part="row" role="tablist" aria-label=${this.label || nothing} @click=${(event: Event) => this.choose((event.target as Element).closest('dz-tab') as DzTab)} @keydown=${this.key}>
        <slot name="tab" @slotchange=${this.show}></slot>
        <span class="mark" part="mark" hidden></span>
      </div>
      <slot @slotchange=${this.show}></slot>
    `;
  }

  static override styles = [
    base,
    css`
      :host {
        display: block;
        min-inline-size: 0;
      }

      .row {
        position: relative;
        display: flex;
        gap: 1.5rem;
        overflow-x: auto;
        scrollbar-width: none;
        box-shadow: inset 0 -0.0625rem 0 var(--dz-color-border-default);
      }

      .row::-webkit-scrollbar {
        display: none;
      }

      .mark {
        position: absolute;
        inset-block-end: 0;
        left: 0;
        inline-size: var(--wide);
        block-size: 0.1875rem;
        translate: var(--from) 0;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-bg-brand);
        transition: translate var(--dz-motion-duration-normal) var(--dz-motion-easing-standard), inline-size var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      .mark[hidden] {
        display: none;
      }
    `,
  ];
}

define('dz-tab', DzTab);
define('dz-tab-panel', DzTabPanel);
define('dz-tabs', DzTabs);
