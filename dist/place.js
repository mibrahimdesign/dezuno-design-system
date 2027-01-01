// Puts a small window next to what opened it, inside the screen, and keeps it there while the page moves.
export function keepBeside(anchor, box, centered, above) {
    const put = () => {
        const space = 8;
        const at = anchor.getBoundingClientRect();
        const { offsetWidth: width, offsetHeight: height } = box;
        const turned = getComputedStyle(anchor).direction === 'rtl';
        const start = centered ? at.left + at.width / 2 - width / 2 : turned ? at.right - width : at.left;
        const over = at.top - height - space;
        const under = at.bottom + space;
        const roomUnder = under + height <= innerHeight - space;
        const top = above ? (over >= space ? over : under) : roomUnder || over < space ? under : over;
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
        box.style.setProperty('left', `${Math.max(space, Math.min(start, document.documentElement.clientWidth - width - space)) / rem}rem`);
        box.style.setProperty('top', `${top / rem}rem`);
    };
    put();
    addEventListener('scroll', put, { capture: true, passive: true });
    addEventListener('resize', put);
    return () => {
        removeEventListener('scroll', put, { capture: true });
        removeEventListener('resize', put);
    };
}
