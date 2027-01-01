import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
import type { Size } from './base.js';
declare const variants: readonly ["primary", "accent", "secondary", "destructive"];
declare const looks: readonly ["fill", "outline", "subtle"];
declare const types: readonly ["button", "submit", "reset"];
export type ButtonVariant = (typeof variants)[number];
export type ButtonLook = (typeof looks)[number];
export type ButtonType = (typeof types)[number];
export declare class DzButton extends LitElement {
    static formAssociated: boolean;
    static shadowRootOptions: {
        delegatesFocus: boolean;
        clonable?: boolean;
        customElementRegistry?: CustomElementRegistry | null;
        mode: ShadowRootMode;
        serializable?: boolean;
        slotAssignment?: SlotAssignmentMode;
    };
    variant: ButtonVariant;
    look: ButtonLook;
    size: Size;
    type: ButtonType;
    /** A name for screen readers, for a button that shows only an icon. */
    label: string;
    disabled: boolean;
    loading: boolean;
    block: boolean;
    private readonly internals;
    constructor();
    /** Switched off by itself or by the fieldset around it. */
    private get off();
    formDisabledCallback(): void;
    private readonly stopWhenOff;
    private press;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
export {};
