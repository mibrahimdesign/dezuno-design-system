var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// <dz-empty-state>: what a place says when nothing is in it yet, and the way to go on. The wall is made of quarter rings of the mark.
import { LitElement, css, html, nothing, svg } from 'lit';
import { property } from 'lit/decorators.js';
import { base, oneOf } from './base.js';
import { define } from './define.js';
const pictures = ['search', 'inbox', 'cart', 'done', 'none'];
/** A quarter ring, in a tile of 40 by 40. */
const tile = 'M0 40A40 40 0 0 1 40 0V18A22 22 0 0 0 18 40Z';
const colors = { b: 'brand', s: 'soft', w: 'warm', i: 'ink' };
// Seven tiles across and four down: a letter for the color, a number for the quarter turns. The middle stays free for the drawing.
const walls = {
    search: '. s0 b1 . . s1 . / s3 w2 . . . b0 s1 / b0 s1 . . . s2 w3 / . s3 i2 . b3 s2 .',
    inbox: '. . s0 b1 s0 . . / s0 b1 . . . w0 s1 / s3 w2 . . . b3 s2 / . s0 i1 . s0 b1 .',
    cart: 's0 w1 . . s0 . . / s3 b2 . . . b1 s2 / . s0 . . . s3 w2 / i3 b2 s1 . s3 b2 .',
    done: 's0 b1 . . . b0 s1 / b3 w2 . . . w3 b2 / b0 w1 . . . w0 b1 / s3 b2 . . . b3 s2',
};
const things = {
    search: svg `<g class="roam"><circle class="paper line" cx="-4" cy="-4" r="22"/><path class="glint" d="M-17 -5A13 13 0 0 1 -4 -17"/><path class="line heavy" d="M13 13L28 28"/></g>`,
    inbox: svg `<path class="paper line" d="M-32 4L-22 -18H22L32 4V22A6 6 0 0 1 26 28H-26A6 6 0 0 1 -32 22Z"/><g class="fall"><path class="warm line" d="M-14 -38H8L14 -32V-10H-14Z"/><path class="line" d="M-7 -28H4M-7 -20H7"/></g><path class="brand line" d="M-32 4H-13C-11 13 11 13 13 4H32V22A6 6 0 0 1 26 28H-26A6 6 0 0 1 -32 22Z"/>`,
    cart: svg `<g class="roll"><path class="line" d="M-36 -24H-27L-18 12H20"/><path class="brand line" d="M-25 -16H30L23 5H-20Z"/><circle class="paper line" cx="-12" cy="23" r="6"/><circle class="paper line" cx="15" cy="23" r="6"/></g>`,
    done: svg `<circle class="brand line" r="28"/><path class="check" d="M-12 1L-3 10L13 -9"/>`,
};
export class DzEmptyState extends LitElement {
    constructor() {
        super(...arguments);
        this.heading = '';
        this.text = '';
        this.picture = 'search';
    }
    drawWall(name) {
        return (walls[name] ?? '').split(' / ').flatMap((row, y) => row.split(' ').map((cell, x) => {
            const color = colors[cell[0]];
            return color ? svg `<g transform="translate(${x * 40} ${y * 40})"><path class="tile ${color}" data-turn=${Number(cell[1])} data-at=${x + y} d=${tile} /></g>` : svg ``;
        }));
    }
    updated() {
        this.renderRoot.querySelectorAll('.tile').forEach((element) => {
            element.style.setProperty('--turn', `${Number(element.dataset['turn']) * 90}deg`);
            element.style.setProperty('--at', element.dataset['at'] ?? '0');
        });
    }
    render() {
        const picture = oneOf(pictures, this.picture);
        return html `<div class="place" part="place">
      ${picture === 'none' ? nothing : html `<svg class="scene" part="picture" viewBox="0 0 280 160" aria-hidden="true">${this.drawWall(picture)}${svg `<g transform="translate(140 80)"><circle class="plate" r="54" />${things[picture]}</g>`}</svg>`}
      ${this.heading ? html `<h3 part="heading">${this.heading}</h3>` : nothing}
      ${this.text ? html `<p part="text">${this.text}</p>` : nothing}
      <slot></slot>
      <div class="actions"><slot name="actions"></slot></div>
    </div>`;
    }
    static { this.styles = [
        base,
        css `
      :host {
        display: block;
      }

      .place {
        display: grid;
        justify-items: center;
        gap: 0.5rem;
        padding: 1rem;
        text-align: center;
      }

      /* The wall. The tiles turn into their places, and turn again under the mouse. */
      .scene {
        inline-size: min(17.5rem, 100%);
        block-size: auto;
        margin-block-end: 1rem;
        overflow: visible;
      }

      .tile {
        transform-box: fill-box;
        transform-origin: center;
        rotate: var(--turn);
        transition: rotate calc(var(--dz-motion-duration-slow) * 1.5) calc(var(--at) * 35ms) var(--dz-motion-easing-standard);
        animation: settle calc(var(--dz-motion-duration-slow) * 2) calc(var(--at) * 50ms) var(--dz-motion-easing-standard) backwards;
      }

      @media (hover: hover) {
        .scene:hover .tile {
          rotate: calc(var(--turn) + 180deg);
        }
      }

      .brand {
        fill: var(--dz-color-bg-brand);
      }

      .soft {
        fill: color-mix(in oklab, var(--dz-color-bg-brand) 20%, var(--dz-color-bg-default));
      }

      .warm {
        fill: var(--dz-color-ochre-400);
      }

      .ink {
        fill: var(--dz-color-text-default);
      }

      .plate,
      .paper {
        fill: var(--dz-color-bg-default);
      }

      /* The drawing in the middle. */
      .line,
      .glint,
      .check {
        stroke: var(--dz-color-text-default);
        stroke-width: 3.5;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      path.line:not(.brand, .warm, .paper),
      .glint,
      .check {
        fill: none;
      }

      .line.heavy {
        stroke-width: 8;
      }

      .glint {
        stroke: var(--dz-color-ochre-400);
      }

      .check {
        stroke: var(--dz-color-text-on-brand);
        stroke-width: 6;
      }

      .roam {
        animation: roam 3.6s 700ms ease-in-out 2;
      }

      .fall {
        animation: fall 1.4s 500ms var(--dz-motion-easing-standard) backwards;
      }

      .roll {
        animation: roll 1.5s 300ms var(--dz-motion-easing-standard) backwards;
      }

      @keyframes settle {
        from {
          opacity: 0;
          rotate: calc(var(--turn) - 180deg);
          scale: 0.4;
        }
      }

      @keyframes roam {
        25% {
          translate: 0.75rem -0.5rem;
        }

        50% {
          translate: 0.25rem 0.625rem;
        }

        75% {
          translate: -0.75rem -0.25rem;
        }
      }

      @keyframes fall {
        from {
          opacity: 0;
          translate: 0 -2rem;
          rotate: -14deg;
        }
      }

      @keyframes roll {
        from {
          opacity: 0;
          translate: -4.5rem 0;
        }
      }

      h3,
      p {
        margin: 0;
      }

      h3 {
        font-size: 1.25rem;
        font-weight: 600;
        line-height: 1.4;
      }

      p {
        max-inline-size: 26rem;
        line-height: 1.6;
        color: var(--dz-color-text-muted);
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.5rem;
        margin-block-start: 0.75rem;
      }

      @media (prefers-reduced-motion: reduce) {
        .scene * {
          animation: none;
          transition: none;
        }
      }
    `,
    ]; }
}
__decorate([
    property()
], DzEmptyState.prototype, "heading", void 0);
__decorate([
    property()
], DzEmptyState.prototype, "text", void 0);
__decorate([
    property()
], DzEmptyState.prototype, "picture", void 0);
define('dz-empty-state', DzEmptyState);
