import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
/** One step. It only holds its words: the row around it draws all of them. */
export declare class DzStep extends LitElement {
    heading: string;
    help: string;
}
export declare class DzSteps extends LitElement {
    /** The open step, from 1. One more than the last means that all are done. */
    current: number;
    label: string;
    private readonly watch;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
