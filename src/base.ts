// What every component shares: the font, the focus ring and the words for screen readers.
import { css } from 'lit';

export const base = css`
  :host {
    box-sizing: border-box;
    max-inline-size: 100%;
    font-family: var(--dz-font-family-base);
    color: var(--dz-color-text-default);
    overflow-wrap: break-word;
  }

  :host([hidden]) {
    display: none !important;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  button,
  input,
  textarea,
  select {
    margin: 0;
    font: inherit;
    color: inherit;
  }

  :focus-visible {
    outline: 0.125rem solid var(--dz-color-border-focus);
    outline-offset: 0.125rem;
  }

  .unseen {
    position: absolute;
    overflow: hidden;
    inline-size: 0.0625rem;
    block-size: 0.0625rem;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`;

/** The bowl of the mark: nearly flat at the start and round at the end. It carries icons, and the part of a field that opens something. */
export const bowl = css`
  .bowl {
    display: grid;
    flex: none;
    place-items: center;
    inline-size: var(--tall);
    block-size: var(--tall);
    border-start-start-radius: 0.375rem;
    border-end-start-radius: 0.375rem;
    /* Half of the height and not more, or the browser makes the flat corners smaller too. */
    border-start-end-radius: calc(var(--tall) / 2);
    border-end-end-radius: calc(var(--tall) / 2);
  }
`;

/** The meanings. A part names its tone and reads --soft, --ink, --fill and --on. */
export const tones = css`
  .neutral {
    --soft: var(--dz-color-bg-neutral-hover);
    --ink: var(--dz-color-text-default);
    --fill: var(--dz-color-text-muted);
    --on: var(--dz-color-bg-default);
  }

  .brand {
    --soft: var(--dz-color-bg-brand-soft);
    --ink: var(--dz-color-text-brand);
    --fill: var(--dz-color-bg-brand);
    --on: var(--dz-color-text-on-brand);
  }

  .info {
    --soft: var(--dz-color-bg-info);
    --ink: var(--dz-color-text-info);
    --fill: var(--dz-color-text-info);
    --on: var(--dz-color-bg-default);
  }

  .success {
    --soft: var(--dz-color-bg-success);
    --ink: var(--dz-color-text-success);
    --fill: var(--dz-color-text-success);
    --on: var(--dz-color-bg-default);
  }

  .warning {
    --soft: var(--dz-color-bg-warning);
    --ink: var(--dz-color-text-warning);
    --fill: var(--dz-color-text-warning);
    --on: var(--dz-color-bg-default);
  }

  .danger,
  .error {
    --soft: var(--dz-color-bg-danger);
    --ink: var(--dz-color-text-danger);
    --fill: var(--dz-color-bg-danger-strong);
    --on: var(--dz-color-text-on-danger-strong);
  }
`;

export type Size = 'small' | 'medium' | 'large';

/** The value when it is in the list, else the first one. */
export const oneOf = <T extends string>(list: readonly T[], value: string): T => list.find((item) => item === value) ?? (list[0] as T);

export const sizes: readonly Size[] = ['medium', 'small', 'large'];

/** How long a movement takes, in milliseconds. It is 0 when the device asks for less motion. */
export function timeOf(element: Element, name: 'fast' | 'normal' | 'move' | 'slow'): number {
  const text = getComputedStyle(element).getPropertyValue(`--dz-motion-duration-${name}`).trim();
  return (parseFloat(text) || 0) * (text.endsWith('ms') ? 1 : 1000);
}

let count = 0;
/** An id that no other element has. */
export const nextId = (name: string): string => `dz-${name}-${++count}`;
