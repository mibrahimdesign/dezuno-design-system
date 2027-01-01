import type { PropertyValues, TemplateResult } from 'lit';
import { Field } from './field.js';
export declare class DzTextarea extends Field {
    value: string;
    placeholder: string;
    rows: number;
    maxlength: number;
    readonly: boolean;
    protected formValue(): string;
    protected startAgain(): void;
    protected updated(changed: PropertyValues): void;
    /** Firefox and older Safari do not know field-sizing, so the height is measured there. */
    private grow;
    private typed;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
