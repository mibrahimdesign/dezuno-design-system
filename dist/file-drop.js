var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-file-drop>: a place to drop files or to choose them. The page decides what happens with them.
import { css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { base, bowl } from './base.js';
import { define } from './define.js';
import { Field, fieldStyles } from './field.js';
import { sign } from './icons.js';
import { languageOf, say } from './words.js';
export class DzFileDrop extends Field {
    constructor() {
        super(...arguments);
        /** The large line, such as "Drop your files here". */
        this.text = '';
        /** As in a plain file field, such as "image/*,.pdf". */
        this.accept = '';
        this.multiple = false;
        /** The largest file, in megabytes. 0 takes any size. */
        this.limit = 0;
        this.files = [];
        this.over = false;
    }
    formValue() {
        return null;
    }
    startAgain() {
        this.files = [];
    }
    /** The files themselves go to the form, under the name of the field. */
    tellForm() {
        const data = new FormData();
        if (this.name)
            for (const file of this.files)
                data.append(this.name, file);
        this.internals.setFormValue(this.files.length ? data : null);
        const { control } = this;
        if (this.error)
            this.internals.setValidity({ customError: true }, this.error, control ?? undefined);
        else if (this.required && !this.files.length)
            this.internals.setValidity({ valueMissing: true }, say(this, 'file'), control ?? undefined);
        else
            this.internals.setValidity({});
    }
    fits(file) {
        if (this.limit > 0 && file.size > this.limit * 1e6)
            return false;
        const list = this.accept.split(',').map((item) => item.trim().toLowerCase()).filter(Boolean);
        return (!list.length ||
            list.some((item) => (item.startsWith('.') ? file.name.toLowerCase().endsWith(item) : item.endsWith('/*') ? file.type.startsWith(item.slice(0, -1)) : file.type === item)));
    }
    take(list) {
        const given = [...(list ?? [])];
        const fitting = given.filter((file) => this.fits(file));
        if (!given.length || this.off)
            return;
        if (!fitting.length) {
            this.refusal = say(this, 'unfit');
            return;
        }
        this.files = this.multiple ? [...this.files, ...fitting] : fitting.slice(0, 1);
        this.refusal = fitting.length < given.length ? say(this, 'unfit') : '';
        this.dispatchEvent(new Event('change', { bubbles: true }));
    }
    drop(event) {
        event.preventDefault();
        this.over = false;
        this.take(event.dataTransfer?.files);
    }
    leave(file) {
        this.files = this.files.filter((other) => other !== file);
        this.dispatchEvent(new Event('change', { bubbles: true }));
        this.focus();
    }
    sizeOf(file) {
        const large = file.size >= 1e6;
        const style = { style: 'unit', unit: large ? 'megabyte' : 'kilobyte', maximumFractionDigits: large ? 1 : 0 };
        return new Intl.NumberFormat(languageOf(this), style).format(file.size / (large ? 1e6 : 1e3));
    }
    render() {
        return html `
      ${this.drawLabel('field')}
      <div
        class="area ${this.over ? 'is-over' : ''} ${this.wrong ? 'is-wrong' : ''}"
        part="area"
        @dragover=${(event) => {
            event.preventDefault();
            this.over = !this.off;
        }}
        @dragleave=${() => (this.over = false)}
        @drop=${this.drop}
      >
        <span class="bowl">${sign('upload')}</span>
        <span class="text">${this.text || say(this, 'drop')}</span>
        <input
          id="field"
          type="file"
          accept=${this.accept || nothing}
          ?multiple=${this.multiple}
          ?disabled=${this.off}
          aria-label=${this.label ? nothing : this.text || say(this, 'drop')}
          aria-describedby="note"
          @change=${(event) => {
            const field = event.target;
            this.take(field.files);
            field.value = '';
        }}
        />
      </div>
      ${this.files.length
            ? html `<ul class="files">
            ${this.files.map((file) => html `<li>
                <span class="name">${file.name}</span><span class="size">${this.sizeOf(file)}</span>
                <button type="button" aria-label="${say(this, 'remove')} ${file.name}" @click=${() => this.leave(file)}>${sign('close')}</button>
              </li>`)}
          </ul>`
            : nothing}
      ${this.drawNote()}
    `;
    }
    static { this.styles = [
        base,
        bowl,
        fieldStyles,
        css `
      .area {
        position: relative;
        display: grid;
        justify-items: center;
        gap: 0.75rem;
        padding: 1.75rem 1.5rem;
        border: 0.125rem dashed var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
        background-color: var(--dz-color-bg-default);
        text-align: center;
        transition: background-color var(--dz-motion-duration-fast), border-color var(--dz-motion-duration-fast);
      }

      .area.is-wrong {
        border-color: var(--dz-color-text-danger);
      }

      .area:has(:focus-visible) {
        border-color: var(--dz-color-border-focus);
        box-shadow: 0 0 0 0.1875rem color-mix(in oklab, var(--dz-color-border-focus) 24%, transparent);
      }

      .bowl {
        --tall: 2.75rem;
        background-color: var(--dz-color-bg-brand-soft);
        color: var(--dz-color-text-brand);
      }

      .bowl .sign {
        inline-size: 1.5rem;
        block-size: 1.5rem;
        transition: translate var(--dz-motion-duration-normal) var(--dz-motion-easing-lively);
      }

      .text {
        font-weight: 500;
      }

      input {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        opacity: 0;
        cursor: pointer;
      }

      /* A file comes near. */
      .is-over {
        border-color: var(--dz-color-bg-brand);
        background-color: var(--dz-color-bg-brand-soft);
      }

      .is-over .bowl .sign {
        translate: 0 -0.25rem;
      }

      @media (hover: hover) {
        .area:hover {
          border-color: var(--dz-color-bg-brand);
        }

        .area:hover .bowl .sign {
          translate: 0 -0.125rem;
        }
      }

      .files {
        display: grid;
        gap: 0.5rem;
        margin: 0.5rem 0 0;
        padding: 0;
        list-style: none;
      }

      li {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding-block: 0.375rem;
        padding-inline: 0.875rem 0.5rem;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-large);
      }

      .name {
        flex: 1;
        min-inline-size: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .size {
        color: var(--dz-color-text-muted);
        font-size: 0.875rem;
      }

      button {
        display: grid;
        place-items: center;
        inline-size: 2rem;
        block-size: 2rem;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: none;
        cursor: pointer;
      }

      button .sign {
        inline-size: 1.125rem;
        block-size: 1.125rem;
      }

      :host(:disabled) .area {
        opacity: 0.55;
      }
    `,
    ]; }
}
__decorate([
    property()
], DzFileDrop.prototype, "text", void 0);
__decorate([
    property()
], DzFileDrop.prototype, "accept", void 0);
__decorate([
    property({ type: Boolean })
], DzFileDrop.prototype, "multiple", void 0);
__decorate([
    property({ type: Number })
], DzFileDrop.prototype, "limit", void 0);
__decorate([
    state()
], DzFileDrop.prototype, "files", void 0);
__decorate([
    state()
], DzFileDrop.prototype, "over", void 0);
define('dz-file-drop', DzFileDrop);
