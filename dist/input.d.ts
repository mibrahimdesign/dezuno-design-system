import type { TemplateResult } from 'lit';
import type { Size } from './base.js';
import { Field } from './field.js';
declare const types: readonly ["text", "email", "password", "search", "tel", "url", "number"];
export type InputType = (typeof types)[number];
export declare class DzInput extends Field {
    value: string;
    type: InputType;
    placeholder: string;
    autocomplete: string;
    size: Size;
    pattern: string;
    minlength: number;
    maxlength: number;
    readonly: boolean;
    protected formValue(): string;
    protected startAgain(): void;
    private typed;
    /** Enter sends the form, as in a plain field. */
    private key;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
