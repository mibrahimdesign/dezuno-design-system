import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
declare const variants: readonly ["info", "success", "warning", "error", "neutral"];
export type MessageVariant = (typeof variants)[number];
export declare class DzMessage extends LitElement {
    heading: string;
    variant: MessageVariant;
    closable: boolean;
    private close;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
