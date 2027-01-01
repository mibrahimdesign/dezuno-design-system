import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
declare const looks: readonly ["plain", "soft", "outline"];
export declare class DzCard extends LitElement {
    look: (typeof looks)[number];
    /** The places that have something in them. */
    private filled;
    private note;
    private place;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
