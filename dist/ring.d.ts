import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
declare const toneNames: readonly ["brand", "success", "warning", "danger", "info", "quiet"];
declare const sizes: readonly ["medium", "small", "large"];
export declare class DzRing extends LitElement {
    value: number;
    max: number;
    label: string;
    tone: (typeof toneNames)[number];
    size: (typeof sizes)[number];
    private get share();
    protected updated(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
