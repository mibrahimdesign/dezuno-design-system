var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-avatar>: a person or a team, as a picture or as the first letters of the name.
import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { base, oneOf } from './base.js';
import { define } from './define.js';
const sizes = ['medium', 'small', 'large'];
const colors = ['neutral', 'blue', 'teal', 'green', 'orange', 'red'];
export class DzAvatar extends LitElement {
    constructor() {
        super(...arguments);
        this.src = '';
        this.name = '';
        this.size = 'medium';
        this.color = 'neutral';
        this.broken = false;
    }
    willUpdate(changed) {
        if (changed.has('src'))
            this.broken = false;
    }
    /** Arabic letters join, so a small space keeps the two apart. */
    get letters() {
        const words = this.name.trim().split(/\s+/).filter(Boolean);
        const first = [words[0], words.length > 1 ? words.at(-1) : ''].map((word) => [...(word ?? '')][0] ?? '');
        return first.join(/\p{Script=Arabic}/u.test(first[0] ?? '') ? '\u200c' : '').toUpperCase();
    }
    render() {
        const picture = this.src && !this.broken;
        return html `<span class="avatar ${oneOf(sizes, this.size)} ${oneOf(colors, this.color)}" part="avatar" role=${this.name ? 'img' : nothing} aria-label=${this.name || nothing}>
      ${picture ? html `<img src=${this.src} alt="" @error=${() => (this.broken = true)} />` : this.letters}
    </span>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .avatar {
        display: grid;
        place-items: center;
        flex: none;
        inline-size: var(--box);
        block-size: var(--box);
        overflow: hidden;
        border-radius: 50%;
        background-color: var(--soft);
        color: var(--ink);
        font-size: calc(var(--box) * 0.36);
        font-weight: 600;
        line-height: 1;
      }

      .small {
        --box: 2rem;
      }

      .medium {
        --box: 2.75rem;
      }

      .large {
        --box: 4rem;
      }

      .neutral {
        --soft: var(--dz-color-bg-neutral-active);
        --ink: var(--dz-color-text-default);
      }

      .blue {
        --soft: light-dark(#cadbfe, #113091);
        --ink: light-dark(#113091, #cadbfe);
      }

      .teal {
        --soft: light-dark(#b7e6e1, #014743);
        --ink: light-dark(#014743, #b7e6e1);
      }

      .green {
        --soft: light-dark(#bde7ca, #024a28);
        --ink: light-dark(#024a28, #bde7ca);
      }

      .orange {
        --soft: light-dark(#f2d6ac, #523702);
        --ink: light-dark(#523702, #f2d6ac);
      }

      .red {
        --soft: light-dark(#ffcec3, #740f00);
        --ink: light-dark(#740f00, #ffcec3);
      }

      img {
        inline-size: 100%;
        block-size: 100%;
        object-fit: cover;
      }
    `,
    ]; }
}
__decorate([
    property()
], DzAvatar.prototype, "src", void 0);
__decorate([
    property()
], DzAvatar.prototype, "name", void 0);
__decorate([
    property()
], DzAvatar.prototype, "size", void 0);
__decorate([
    property()
], DzAvatar.prototype, "color", void 0);
__decorate([
    state()
], DzAvatar.prototype, "broken", void 0);
define('dz-avatar', DzAvatar);
