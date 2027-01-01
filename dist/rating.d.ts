import type { TemplateResult } from 'lit';
import { Field } from './field.js';
export declare class DzRating extends Field {
    value: number;
    max: number;
    /** Only shows the score, also parts of a star. */
    readonly: boolean;
    protected formValue(): string | null;
    protected startAgain(): void;
    private get count();
    private give;
    protected updated(): void;
    private draw;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
