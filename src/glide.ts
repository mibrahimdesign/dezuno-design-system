// Lets a mark travel from the old choice to the new one, in any direction of reading.
export function glide(mark: HTMLElement | null, target: HTMLElement | undefined): void {
  if (!mark) return;
  mark.hidden = !target;
  if (!target) return;
  const first = !mark.style.getPropertyValue('--wide');
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  if (first) mark.style.setProperty('transition', 'none');
  // Measured on the screen: offsetLeft is wrong for an element in a slot.
  const row = mark.parentElement as HTMLElement;
  const from = target.getBoundingClientRect().left - row.getBoundingClientRect().left - row.clientLeft + row.scrollLeft;
  mark.style.setProperty('--from', `${from / rem}rem`);
  mark.style.setProperty('--wide', `${target.offsetWidth / rem}rem`);
  if (first) requestAnimationFrame(() => mark.style.removeProperty('transition'));
}
