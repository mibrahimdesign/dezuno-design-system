import { LitElement } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
export declare class DzTooltip extends LitElement {
    text: string;
    private timer;
    private letGo;
    constructor();
    disconnectedCallback(): void;
    private get box();
    private show;
    private hide;
    private readonly escape;
    /** The words are told to the screen reader on the element itself, since an id does not reach through a shadow root. */
    private tell;
    protected updated(changed: PropertyValues): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
