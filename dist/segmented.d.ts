import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
export declare class DzSegment extends LitElement {
    value: string;
    disabled: boolean;
    connectedCallback(): void;
    protected updated(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export declare class DzSegmented extends LitElement {
    value: string;
    /** What is chosen here, for screen readers. */
    label: string;
    private readonly measure;
    connectedCallback(): void;
    disconnectedCallback(): void;
    focus(options?: FocusOptions): void;
    private get segments();
    private get chosen();
    private choose;
    private key;
    private move;
    private show;
    protected updated(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
