import { LitElement } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
export declare class DzDialog extends LitElement {
    heading: string;
    open: boolean;
    /** Only the buttons of the page close it. */
    locked: boolean;
    private hasFooter;
    private get window();
    show(): void;
    close(): void;
    protected updated(changed: PropertyValues): void;
    disconnectedCallback(): void;
    private closed;
    private cancel;
    /** A press that began inside and ended outside, such as selecting text, keeps it open. */
    private from;
    private press;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
