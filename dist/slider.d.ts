import type { PropertyValues, TemplateResult } from 'lit';
import { Field } from './field.js';
export declare class DzSlider extends Field {
    value: number;
    min: number;
    max: number;
    step: number;
    /** Written after the number, such as "%". */
    unit: string;
    /** Writes the value beside the label. */
    shown: boolean;
    protected formValue(): string;
    protected startAgain(): void;
    private slide;
    /** Not every browser turns the left and right keys around in Arabic, so we do. */
    private key;
    private get written();
    protected updated(changed: PropertyValues): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
