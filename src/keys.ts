// Arrow keys in a row or a list. In Arabic the left arrow goes on and the right arrow goes back.
export function stepOf(event: KeyboardEvent, along: 'row' | 'list' | 'both', host: Element): number {
  const turned = getComputedStyle(host).direction === 'rtl';
  const row = along !== 'list';
  const list = along !== 'row';
  if (row && event.key === (turned ? 'ArrowLeft' : 'ArrowRight')) return 1;
  if (row && event.key === (turned ? 'ArrowRight' : 'ArrowLeft')) return -1;
  if (list && event.key === 'ArrowDown') return 1;
  if (list && event.key === 'ArrowUp') return -1;
  return 0;
}

/** The place after a key, or -1 when the key means nothing here. It goes round at both ends. */
export function placeAfter(event: KeyboardEvent, now: number, count: number, along: 'row' | 'list' | 'both', host: Element): number {
  if (!count) return -1;
  if (event.key === 'Home') return 0;
  if (event.key === 'End') return count - 1;
  const step = stepOf(event, along, host);
  return step ? (now + step + count) % count : -1;
}
