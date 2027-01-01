import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
export declare class DzMenuItem extends LitElement {
    disabled: boolean;
    /** "destructive" is for what cannot be taken back. */
    variant: 'default' | 'destructive';
    connectedCallback(): void;
    protected updated(): void;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export declare class DzMenu extends LitElement {
    open: boolean;
    label: string;
    private letGo;
    private typed;
    private typing;
    private get items();
    private get opener();
    private get box();
    private readonly outside;
    disconnectedCallback(): void;
    show(last?: boolean): void;
    close(back?: boolean): void;
    /** The page listens to the click of the item. A key makes the same click. */
    private choose;
    private itemOf;
    private key;
    /** Typing the first letters goes to the item. */
    private find;
    private openerKey;
    private prepare;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
