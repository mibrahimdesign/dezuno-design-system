import { LitElement } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import type { Size } from './base.js';
import { Field } from './field.js';
/** One choice. It is never shown itself: the select copies it into the list of the device. */
export declare class DzOption extends LitElement {
    value: string;
    disabled: boolean;
    static styles: import("lit").CSSResult;
}
export declare class DzSelect extends Field {
    value: string;
    /** Shown until something is chosen. */
    placeholder: string;
    size: Size;
    private readonly watch;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected formValue(): string;
    protected startAgain(): void;
    private chosen;
    /** The options of the page are copied into the native field. */
    protected updated(changed: PropertyValues): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
