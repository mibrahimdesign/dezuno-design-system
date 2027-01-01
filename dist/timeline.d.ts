import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
declare const statuses: readonly ["done", "current", "next", "problem"];
export type TimelineItemStatus = (typeof statuses)[number];
export declare class DzTimeline extends LitElement {
    connectedCallback(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export declare class DzTimelineItem extends LitElement {
    heading: string;
    text: string;
    /** When, in the words of the page. */
    time: string;
    status: TimelineItemStatus;
    connectedCallback(): void;
    private drawMark;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
