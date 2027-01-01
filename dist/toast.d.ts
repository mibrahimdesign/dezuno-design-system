import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
declare const variants: readonly ["success", "info", "warning", "error"];
export type ToastVariant = (typeof variants)[number];
export interface ToastOptions {
    heading: string;
    text?: string;
    variant?: ToastVariant;
    /** A word to press, such as "Undo", and what it does. */
    action?: {
        label: string;
        run: () => void;
    };
    /** Milliseconds. 0 keeps it until people close it. */
    duration?: number;
}
/** The place all toasts appear in. toast() makes one when the page has none. */
export declare class DzToaster extends LitElement {
    lang: string;
    private list;
    /** Returns what closes it. */
    show(options: ToastOptions): () => void;
    connectedCallback(): void;
    private run;
    private rest;
    private close;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export declare function toast(options: ToastOptions): () => void;
export {};
