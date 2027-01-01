import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
export declare class DzPagination extends LitElement {
    page: number;
    pages: number;
    label: string;
    /** 0 stands for a gap. There are always the same number of places, so nothing jumps. */
    private get places();
    private go;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
