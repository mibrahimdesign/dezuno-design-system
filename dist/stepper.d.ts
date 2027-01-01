import type { PropertyValues, TemplateResult } from 'lit';
import { Field } from './field.js';
export declare class DzStepper extends Field {
    value: number;
    min: number;
    max: number;
    step: number;
    protected formValue(): string;
    protected updated(changed: PropertyValues): void;
    protected startAgain(): void;
    private set;
    private keepFocus;
    private key;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
