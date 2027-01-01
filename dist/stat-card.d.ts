import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
import './number.js';
declare const formats: {
    readonly number: "number";
    readonly compact: "short";
    readonly percent: "percent";
    readonly currency: "money";
};
export declare class DzStatCard extends LitElement {
    heading: string;
    value: number;
    /** The value before. The change in percent is worked out from it. */
    was: number;
    /** Beside the change, such as "since last month". */
    text: string;
    format: keyof typeof formats;
    currency: string;
    /** The way there, with commas: "4, 6, 5, 9". */
    values: string;
    /** What is good news: more, or less, as with complaints. */
    good: 'up' | 'down';
    private hasIcon;
    /** The numbers in a box of 100 by 40. They run from left to right in Arabic too. */
    private get points();
    /** A soft line that never swings above or below its numbers. */
    private drawWay;
    private drawChange;
    protected updated(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
