import type { TemplateResult } from 'lit';
import { Field } from './field.js';
export declare class DzFileDrop extends Field {
    /** The large line, such as "Drop your files here". */
    text: string;
    /** As in a plain file field, such as "image/*,.pdf". */
    accept: string;
    multiple: boolean;
    /** The largest file, in megabytes. 0 takes any size. */
    limit: number;
    files: File[];
    private over;
    protected formValue(): null;
    protected startAgain(): void;
    /** The files themselves go to the form, under the name of the field. */
    protected tellForm(): void;
    private fits;
    private take;
    private drop;
    private leave;
    private sizeOf;
    protected render(): TemplateResult;
    static styles: import("lit").CSSResult[];
}
