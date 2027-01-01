// <dz-segmented> with <dz-segment> inside: a few choices side by side that change what is shown.
import { LitElement, css, html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { base } from './base.js';
import { define } from './define.js';
import { glide } from './glide.js';
import { placeAfter } from './keys.js';

export class DzSegment extends LitElement {
  @property({ reflect: true }) value = '';
  @property({ type: Boolean, reflect: true }) disabled = false;

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'radio');
  }

  protected override updated(): void {
    if (this.disabled) this.setAttribute('aria-disabled', 'true');
    else this.removeAttribute('aria-disabled');
  }

  protected override render(): TemplateResult {
    return html`<slot name="start"></slot><slot></slot>`;
  }

  static override styles = [
    base,
    css`
      :host {
        position: relative;
        display: inline-flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        min-block-size: 2rem;
        padding-inline: 1rem;
        border-radius: var(--dz-radius-medium);
        color: var(--dz-color-text-muted);
        font-size: 0.875rem;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        transition: color var(--dz-motion-duration-fast);
        -webkit-tap-highlight-color: transparent;
      }

      :host([aria-checked='true']) {
        color: var(--dz-color-text-default);
      }

      :host([disabled]) {
        opacity: 0.5;
        cursor: not-allowed;
      }

      :host(:focus-visible) {
        outline: 0.125rem solid var(--dz-color-border-focus);
      }

      ::slotted(svg) {
        inline-size: 1.125rem;
        block-size: 1.125rem;
      }

      @media (hover: hover) {
        :host(:hover:not([disabled])) {
          color: var(--dz-color-text-default);
        }
      }

      @media (forced-colors: active) {
        :host([aria-checked='true']) {
          outline: 0.125rem solid Highlight;
        }
      }
    `,
  ];
}

export class DzSegmented extends LitElement {
  @property() value = '';
  /** What is chosen here, for screen readers. */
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

  override focus(options?: FocusOptions): void {
    this.chosen?.focus(options);
  }

  private get segments(): DzSegment[] {
    return [...this.querySelectorAll<DzSegment>('dz-segment')];
  }

  private get chosen(): DzSegment | undefined {
    const { segments } = this;
    return segments.find((segment) => segment.value === this.value) ?? segments.find((segment) => !segment.disabled);
  }

  private choose(segment: DzSegment | null | undefined): void {
    if (!segment || segment.disabled || segment === this.chosen) return;
    this.value = segment.value;
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private key(event: KeyboardEvent): void {
    const now = (event.target as Element).closest<DzSegment>('dz-segment');
    const open = this.segments.filter((segment) => !segment.disabled);
    const next = event.key === ' ' ? now : open[placeAfter(event, open.indexOf(now as DzSegment), open.length, 'both', this)];
    if (!next) return;
    event.preventDefault();
    next.focus();
    this.choose(next);
  }

  private move(): void {
    glide(this.renderRoot.querySelector('.mark'), this.chosen);
  }

  private show(): void {
    const { chosen } = this;
    for (const segment of this.segments) {
      segment.setAttribute('aria-checked', String(segment === chosen));
      segment.tabIndex = segment === chosen ? 0 : -1;
    }
    this.move();
  }

  protected override updated(): void {
    this.show();
  }

  protected override render(): TemplateResult {
    return html`<div class="row" part="row" role="radiogroup" aria-label=${this.label || nothing} @click=${(event: Event) => this.choose((event.target as Element).closest<DzSegment>('dz-segment'))} @keydown=${this.key}>
      <span class="mark" part="mark" hidden></span><slot @slotchange=${this.show}></slot>
    </div>`;
  }

  static override styles = [
    base,
    css`
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      .row {
        position: relative;
        display: flex;
        padding: 0.25rem;
        border-radius: var(--dz-radius-large);
        background-color: var(--dz-color-bg-neutral-hover);
      }

      .mark {
        position: absolute;
        inset-block: 0.25rem;
        left: 0;
        inline-size: var(--wide);
        translate: var(--from) 0;
        border-radius: var(--dz-radius-medium);
        background-color: light-dark(#ffffff, var(--dz-color-bg-neutral-active));
        box-shadow: 0 0.0625rem 0.1875rem rgb(0 0 0 / 0.14);
        transition:
          translate var(--dz-motion-duration-normal) var(--dz-motion-easing-standard),
          inline-size var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      .mark[hidden] {
        display: none;
      }
    `,
  ];
}

define('dz-segment', DzSegment);
define('dz-segmented', DzSegmented);
