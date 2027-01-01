import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
declare const variants: readonly ["neutral", "primary", "info", "success", "warning", "error"];
declare const looks: readonly ["light", "solid"];
export type BadgeVariant = (typeof variants)[number];
export declare class DzBadge extends LitElement {
    variant: BadgeVariant;
    look: (typeof looks)[number];
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
