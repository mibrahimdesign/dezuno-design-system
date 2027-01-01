import { LitElement } from 'lit';
import type { TemplateResult } from 'lit';
export declare class DzAccordion extends LitElement {
    static shadowRootOptions: {
        delegatesFocus: boolean;
        clonable?: boolean;
        customElementRegistry?: CustomElementRegistry | null;
        mode: ShadowRootMode;
        serializable?: boolean;
        slotAssignment?: SlotAssignmentMode;
    };
    heading: string;
    open: boolean;
    name: string;
    private toggle;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
