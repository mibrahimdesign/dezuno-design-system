import { LitElement, nothing } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
export declare abstract class Field extends LitElement {
    static formAssociated: boolean;
    static shadowRootOptions: {
        delegatesFocus: boolean;
        clonable?: boolean;
        customElementRegistry?: CustomElementRegistry | null;
        mode: ShadowRootMode;
        serializable?: boolean;
        slotAssignment?: SlotAssignmentMode;
    };
    label: string;
    help: string;
    /** Set by the page, for example after the server answered. */
    error: string;
    name: string;
    required: boolean;
    disabled: boolean;
    /** What the browser says after a form was sent with this field wrong. */
    protected refusal: string;
    protected readonly internals: ElementInternals;
    constructor();
    get form(): HTMLFormElement | null;
    get validity(): ValidityState;
    checkValidity(): boolean;
    reportValidity(): boolean;
    /** The native field inside. */
    protected get control(): Control | null;
    focus(options?: FocusOptions): void;
    /** What the form sends, or null for nothing. */
    protected abstract formValue(): string | null;
    /** Back to how the page was written. */
    protected abstract startAgain(): void;
    /** Switched off by itself or by the fieldset around it. */
    protected get off(): boolean;
    formDisabledCallback(): void;
    formResetCallback(): void;
    protected updated(_changed: PropertyValues): void;
    protected tellForm(): void;
    /** The usual faults in the language of the page. The browser knows the rest. */
    private reason;
    /** Our own message takes the place of the bubble of the browser, and the first wrong field gets the focus. */
    private readonly showRefusal;
    protected answered(): void;
    /** `change` does not leave a shadow root by itself. */
    protected pass(event: Event): void;
    protected get wrong(): string;
    protected drawLabel(target: string): TemplateResult | typeof nothing;
    /** One line under the field. The error takes the place of the help. */
    protected drawNote(): TemplateResult;
    /** A field without a visible label takes its name from `aria-label` on the tag. */
    protected get spokenName(): string | typeof nothing;
    protected get spokenRequired(): string;
}
export declare const fieldStyles: import("lit").CSSResult;
export {};
