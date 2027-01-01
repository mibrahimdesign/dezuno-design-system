import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
export declare class DzTag extends LitElement {
    removable: boolean;
    /** It hides itself. The page removes it, or stops it with preventDefault(). */
    private leave;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
