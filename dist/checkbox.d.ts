import type { TemplateResult } from 'lit';
import { CheckField } from './check-field.js';
export declare class DzCheckbox extends CheckField {
    /** Some, but not all, of what it stands for. */
    indeterminate: boolean;
    protected changed(event: Event): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
