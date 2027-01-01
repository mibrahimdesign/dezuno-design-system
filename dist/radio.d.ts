import { LitElement } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import { Field } from './field.js';
export declare class DzRadio extends LitElement {
    value: string;
    help: string;
    disabled: boolean;
    checked: boolean;
    constructor();
    connectedCallback(): void;
    private choose;
    protected updated(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export declare class DzRadioGroup extends Field {
    value: string;
    constructor();
    private get radios();
    protected formValue(): string | null;
    protected startAgain(): void;
    focus(options?: FocusOptions): void;
    private choose;
    private readonly move;
    /** One radio is on, and only one is reached with Tab. */
    private show;
    protected updated(changed: PropertyValues): void;
    protected tellForm(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
