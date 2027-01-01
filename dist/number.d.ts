import { LitElement } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
declare const formats: readonly ["number", "money", "percent", "short"];
export type NumberFormat = (typeof formats)[number];
/** A percent is written as people say it: 12 is 12%. */
export declare function numberText(element: Element, value: number, format: string, currency: string): string;
export declare class DzNumber extends LitElement {
    value: number;
    format: NumberFormat;
    currency: string;
    protected updated(_changed: PropertyValues): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
