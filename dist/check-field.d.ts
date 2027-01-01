import type { TemplateResult } from 'lit';
import { Field } from './field.js';
export declare abstract class CheckField extends Field {
    checked: boolean;
    value: string;
    protected formValue(): string | null;
    protected startAgain(): void;
    protected changed(event: Event): void;
    /** `role` is "switch" for a switch. The drawing lies over the native box, which keeps the keyboard and the screen reader. */
    protected drawCheck(role: string, drawing: TemplateResult, mixed?: boolean): TemplateResult;
}
export declare const checkStyles: import("lit").CSSResult;
