import type { PropertyValues, TemplateResult } from 'lit';
import { Field } from './field.js';
declare const states: readonly ["", "checking", "right", "wrong"];
export type OtpState = (typeof states)[number];
export declare class DzOtp extends Field {
    value: string;
    length: number;
    /** What the page knows about the code. The field never decides it. */
    state: OtpState;
    /** Said under the field together with the state. */
    message: string;
    private active;
    private get count();
    protected formValue(): string;
    protected startAgain(): void;
    protected get wrong(): string;
    private typed;
    protected updated(changed: PropertyValues): void;
    private shake;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
