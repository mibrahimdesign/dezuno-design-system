import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
export declare class DzProgress extends LitElement {
    value: number;
    label: string;
    /** Nobody knows how long it takes. */
    indeterminate: boolean;
    private get percent();
    protected updated(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
