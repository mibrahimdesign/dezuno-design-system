import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
declare const sizes: readonly ["medium", "small", "large"];
export declare class DzSpinner extends LitElement {
    size: (typeof sizes)[number];
    label: string;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
