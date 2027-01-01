import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
export declare class DzTab extends LitElement {
    value: string;
    disabled: boolean;
    connectedCallback(): void;
    protected updated(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export declare class DzTabPanel extends LitElement {
    value: string;
    connectedCallback(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export declare class DzTabs extends LitElement {
    value: string;
    label: string;
    private readonly measure;
    connectedCallback(): void;
    disconnectedCallback(): void;
    /** Only its own, not those of tabs inside a panel. */
    private own;
    private get open();
    private choose;
    private key;
    private move;
    private show;
    protected updated(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
