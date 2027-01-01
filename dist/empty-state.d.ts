import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
declare const pictures: readonly ["search", "inbox", "cart", "done", "none"];
export type EmptyStatePicture = (typeof pictures)[number];
export declare class DzEmptyState extends LitElement {
    heading: string;
    text: string;
    picture: EmptyStatePicture;
    private drawWall;
    protected updated(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
