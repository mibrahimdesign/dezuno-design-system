export declare function stepOf(event: KeyboardEvent, along: 'row' | 'list' | 'both', host: Element): number;
/** The place after a key, or -1 when the key means nothing here. It goes round at both ends. */
export declare function placeAfter(event: KeyboardEvent, now: number, count: number, along: 'row' | 'list' | 'both', host: Element): number;
