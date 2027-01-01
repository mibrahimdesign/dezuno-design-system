// The few signs the components draw by themselves, on a grid of 24.
import { svg, html } from 'lit';
import type { TemplateResult } from 'lit';

const paths = {
  close: 'M6.5 6.5l11 11M17.5 6.5l-11 11',
  check: 'M5.5 12.5l4.2 4.2L18.5 7.8',
  minus: 'M6.5 12h11',
  down: 'M6.5 9.5l5.5 5.5 5.5-5.5',
  info: 'M12 11v6M12 7.2v.1',
  warning: 'M12 6.5v7M12 17v.1',
  upload: 'M12 15.5V5M7.5 9.5L12 5l4.5 4.5M5 15v4h14v-4',
  rise: 'M6.5 17.5l11-11M9 6.5h8.5V15',
  fall: 'M6.5 6.5l11 11M9 17.5h8.5V9',
} as const;

export type Sign = keyof typeof paths;

export const sign = (name: Sign): TemplateResult =>
  html`<svg class="sign ${name}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">${svg`<path d=${paths[name]} />`}</svg>`;

export const signOf = (tone: string): Sign => (tone === 'success' ? 'check' : tone === 'warning' || tone === 'error' ? 'warning' : 'info');
