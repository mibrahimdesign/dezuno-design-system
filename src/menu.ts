// <dz-menu>: actions behind a button. The button goes in the slot "trigger", the actions are <dz-menu-item> tags.
import { LitElement, css, html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { placeAfter } from './keys.js';
import { keepBeside } from './place.js';

export class DzMenuItem extends LitElement {
  @property({ type: Boolean, reflect: true }) disabled = false;
  /** "destructive" is for what cannot be taken back. */
  @property({ reflect: true }) variant: 'default' | 'destructive' = 'default';

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'menuitem');
    this.tabIndex = -1;
  }

  protected override updated(): void {
    if (this.disabled) this.setAttribute('aria-disabled', 'true');
    else this.removeAttribute('aria-disabled');
  }

  protected override render(): TemplateResult {
    return html`<slot name="start"></slot><span class="text"><slot></slot></span><slot name="end"></slot>`;
  }

  static override styles = [
    base,
    css`
      :host {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        min-block-size: 2.75rem;
        padding-inline: 0.875rem;
        border-radius: 1.125rem;
        outline: 0;
        font-size: 1rem;
        cursor: pointer;
        user-select: none;
      }

      .text {
        flex: 1;
      }

      ::slotted(:is(svg, [slot='start'])) {
        flex: none;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        color: var(--dz-color-text-muted);
      }

      :host(:focus) {
        background-color: var(--dz-color-bg-neutral-hover);
      }

      :host([variant='destructive']) {
        color: var(--dz-color-text-danger);
      }

      :host([variant='destructive']) ::slotted([slot='start']) {
        color: inherit;
      }

      :host([variant='destructive']:focus) {
        background-color: var(--dz-color-bg-danger);
      }

      :host([disabled]) {
        opacity: 0.5;
        cursor: not-allowed;
      }

      @media (forced-colors: active) {
        :host(:focus) {
          outline: 0.125rem solid Highlight;
        }
      }
    `,
  ];
}

export class DzMenu extends LitElement {
  @property({ type: Boolean, reflect: true }) open = false;
  @property() label = '';

  private letGo: (() => void) | undefined;
  private typed = '';
  private typing = 0;

  private get items(): DzMenuItem[] {
    return [...this.querySelectorAll<DzMenuItem>('dz-menu-item')].filter((item) => !item.disabled && !item.hidden);
  }

  private get opener(): HTMLElement | null {
    return this.querySelector<HTMLElement>('[slot="trigger"]');
  }

  private get box(): HTMLElement | null {
    return this.renderRoot.querySelector('.box');
  }

  private readonly outside = (event: PointerEvent): void => {
    if (!event.composedPath().includes(this)) this.close(false);
  };

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.close(false);
  }

  show(last = false): void {
    const { box, opener } = this;
    if (!box || !opener || this.open) return;
    this.open = true;
    box.showPopover();
    this.letGo = keepBeside(opener, box, false, false);
    opener.setAttribute('aria-expanded', 'true');
    document.addEventListener('pointerdown', this.outside);
    this.items.at(last ? -1 : 0)?.focus({ preventScroll: true });
  }

  close(back = true): void {
    if (!this.open) return;
    this.open = false;
    this.letGo?.();
    if (this.box?.matches(':popover-open')) this.box.hidePopover();
    this.opener?.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', this.outside);
    if (back) this.opener?.focus();
  }

  /** The page listens to the click of the item. A key makes the same click. */
  private choose(event: Event): void {
    if (this.itemOf(event)) this.close();
    else event.stopPropagation();
  }

  private itemOf(event: Event): DzMenuItem | undefined {
    const item = (event.target as Element).closest<DzMenuItem>('dz-menu-item');
    return item && !item.disabled ? item : undefined;
  }

  private key(event: KeyboardEvent): void {
    const { items } = this;
    const now = items.indexOf(event.target as DzMenuItem);
    const next = placeAfter(event, now, items.length, 'list', this);
    if (next >= 0) items[next]?.focus();
    else if (event.key === 'Enter' || event.key === ' ') this.itemOf(event)?.click();
    else if (event.key === 'Escape') this.close();
    else if (event.key === 'Tab') {
      this.close();
      return;
    } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) this.find(event.key, items, now);
    else return;
    event.preventDefault();
    event.stopPropagation();
  }

  /** Typing the first letters goes to the item. */
  private find(letter: string, items: DzMenuItem[], now: number): void {
    clearTimeout(this.typing);
    this.typed += letter.toLowerCase();
    this.typing = window.setTimeout(() => (this.typed = ''), 600);
    const from = this.typed.length > 1 ? now : now + 1;
    [...items.slice(from), ...items.slice(0, from)].find((item) => item.textContent?.trim().toLowerCase().startsWith(this.typed))?.focus();
  }

  private openerKey(event: KeyboardEvent): void {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    this.show(event.key === 'ArrowUp');
  }

  private prepare(): void {
    this.opener?.setAttribute('aria-haspopup', 'menu');
    this.opener?.setAttribute('aria-expanded', String(this.open));
  }

  protected override render(): TemplateResult {
    return html`
      <slot name="trigger" @slotchange=${this.prepare} @click=${() => (this.open ? this.close() : this.show())} @keydown=${this.openerKey}></slot>
      <div
        class="box"
        part="menu"
        popover="manual"
        role="menu"
        aria-label=${this.label || nothing}
        @click=${this.choose}
        @keydown=${this.key}
        @pointermove=${(event: Event) => this.itemOf(event)?.focus({ preventScroll: true })}
      ><slot></slot></div>
    `;
  }

  static override styles = [
    base,
    css`
      :host {
        display: inline-block;
      }

      /* The window under the button. */
      .box {
        position: fixed;
        inset: auto;
        min-inline-size: 14rem;
        max-inline-size: calc(100vw - 1rem);
        max-block-size: calc(100dvh - 1rem);
        margin: 0;
        padding: 0.375rem;
        overflow-y: auto;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-default);
        box-shadow: 0 1rem 2.5rem -0.75rem rgb(0 0 0 / 0.28);
      }

      .box:popover-open {
        animation: drop var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      @keyframes drop {
        from {
          opacity: 0;
          translate: 0 -0.5rem;
        }
      }
    `,
  ];
}

define('dz-menu-item', DzMenuItem);
define('dz-menu', DzMenu);
