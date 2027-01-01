export declare const base: import("lit").CSSResult;
/** The bowl of the mark: nearly flat at the start and round at the end. It carries icons, and the part of a field that opens something. */
export declare const bowl: import("lit").CSSResult;
/** The meanings. A part names its tone and reads --soft, --ink, --fill and --on. */
export declare const tones: import("lit").CSSResult;
export type Size = 'small' | 'medium' | 'large';
/** The value when it is in the list, else the first one. */
export declare const oneOf: <T extends string>(list: readonly T[], value: string) => T;
export declare const sizes: readonly Size[];
/** How long a movement takes, in milliseconds. It is 0 when the device asks for less motion. */
export declare function timeOf(element: Element, name: 'fast' | 'normal' | 'move' | 'slow'): number;
/** An id that no other element has. */
export declare const nextId: (name: string) => string;
