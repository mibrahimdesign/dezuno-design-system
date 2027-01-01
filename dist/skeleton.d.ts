import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
declare const shapes: readonly ["text", "list", "card"];
export declare class DzSkeleton extends LitElement {
    shape: (typeof shapes)[number];
    /** How many lines of text. */
    lines: number;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
