import { LitElement } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
declare const sizes: readonly ["medium", "small", "large"];
declare const colors: readonly ["neutral", "blue", "teal", "green", "orange", "red"];
export declare class DzAvatar extends LitElement {
    src: string;
    name: string;
    size: (typeof sizes)[number];
    color: (typeof colors)[number];
    private broken;
    protected willUpdate(changed: PropertyValues): void;
    /** Arabic letters join, so a small space keeps the two apart. */
    private get letters();
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
