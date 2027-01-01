// Every component of the page: where it stands and what is shown. Its options and its code are in guide/components.js.
import { html } from 'lit';
import type { TemplateResult } from 'lit';
import { toast } from '../../dist/index.js';
import type { DzDialog, DzOtp } from '../../dist/index.js';
import type { Words } from './words.js';

export interface Part {
  name: string;
  /** "wide" takes two columns, "full" all of them. */
  wide?: boolean;
  full?: boolean;
  show: (d: Words['d']) => TemplateResult;
}

const line = (path: string): TemplateResult =>
  html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${path} /></svg>`;
export const pictures = {
  mail: 'M4 6.5h16v11H4zM4.5 7l7.5 6 7.5-6',
  arrow: 'M5.5 12h13M13 6.5l5.5 5.5-5.5 5.5',
  pen: 'M5 19l1-4L15.5 5.5l3 3L9 18z',
  copy: 'M9 9h10v10H9zM5 15V5h10',
  share: 'M12 15V4.5M8 8l4-4 4 4M5 13v6h14v-6',
  chart: 'M5 19V5M5 19h14M9 15l3.5-4 2.5 2.5L19 8',
  bin: 'M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7',
};

const icon = (path: string): TemplateResult => html`<span slot="icon" class="pic">${line(path)}</span>`;

/** The demo code: 482 913 is right, everything else is wrong. */
function check(event: Event): void {
  const field = event.currentTarget as DzOtp;
  field.state = 'checking';
  setTimeout(() => (field.state = field.value === '482913' ? 'right' : 'wrong'), 1100);
}

const dialogOf = (event: Event): DzDialog | null => (event.currentTarget as Element).closest('.tile')!.querySelector('dz-dialog');

export const groups: Record<'actions' | 'forms' | 'data' | 'feedback', Part[]> = {
  actions: [
    {
      name: 'button',
      wide: true,
      show: (d) => html`<div class="row">
        <dz-button variant="accent">${d.save}</dz-button><dz-button>${d.next}</dz-button><dz-button variant="secondary">${d.cancel}</dz-button><dz-button variant="destructive">${d.remove}</dz-button>
      </div><div class="row second"><dz-button size="medium" variant="secondary" look="outline">${d.edit}</dz-button><dz-button size="medium" variant="accent" look="subtle">${d.more}</dz-button><dz-button size="medium" variant="accent" loading>${d.save}</dz-button><dz-button size="medium" disabled>${d.share}</dz-button></div>`,
    },
    {
      name: 'segmented',
      show: (d) => html`<dz-segmented value="week"><dz-segment value="day">${d.day}</dz-segment><dz-segment value="week">${d.week}</dz-segment><dz-segment value="month">${d.month}</dz-segment></dz-segmented>`,
    },
    {
      name: 'menu',
      show: (d) => html`<dz-menu label=${d.menu}>
        <dz-button slot="trigger" variant="secondary">${d.menu}</dz-button>
        <dz-menu-item><span slot="start" class="pic">${line(pictures.pen)}</span>${d.edit}</dz-menu-item>
        <dz-menu-item><span slot="start" class="pic">${line(pictures.copy)}</span>${d.copy}</dz-menu-item>
        <dz-menu-item><span slot="start" class="pic">${line(pictures.share)}</span>${d.share}</dz-menu-item>
        <dz-menu-item variant="destructive"><span slot="start" class="pic">${line(pictures.bin)}</span>${d.remove}</dz-menu-item>
      </dz-menu>`,
    },
    {
      name: 'tabs', wide: true,
      show: (d) => html`<dz-tabs value="one">
        <dz-tab value="one">${d.t1}</dz-tab><dz-tab value="two">${d.t2}</dz-tab><dz-tab value="three">${d.t3}</dz-tab>
        <dz-tab-panel value="one">${d.p1}</dz-tab-panel><dz-tab-panel value="two">${d.p2}</dz-tab-panel><dz-tab-panel value="three">${d.p3}</dz-tab-panel>
      </dz-tabs>`,
    },
    {
      name: 'accordion', wide: true,
      show: (d) => html`<div><dz-accordion name="ask" heading=${d.q1} open>${d.a1}</dz-accordion><dz-accordion name="ask" heading=${d.q2}>${d.a2}</dz-accordion></div>`,
    },
    {
      name: 'steps', full: true,
      show: (d) => html`<dz-steps current="2"><dz-step heading=${d.s1} help=${d.s1h}></dz-step><dz-step heading=${d.s2} help=${d.s2h}></dz-step><dz-step heading=${d.s3} help=${d.s3h}></dz-step></dz-steps>`,
    },
    {
      name: 'pagination', wide: true,
      show: () => html`<dz-pagination page="2" pages="12"></dz-pagination>`,
    },
    {
      name: 'breadcrumb', wide: true,
      show: (d) => html`<dz-breadcrumb><a href="#parts">${d.home}</a><a href="#parts">${d.projects}</a><span>${d.now}</span></dz-breadcrumb>`,
    },
  ],
  forms: [
    {
      name: 'input',
      show: (d) => html`<div class="stack">
        <dz-input label=${d.name} placeholder=${d.namePlace} required></dz-input>
        <dz-input label=${d.mail} value="salma.example.com" error=${d.mailWrong}><span slot="start" class="pic">${line(pictures.mail)}</span></dz-input>
      </div>`,
    },
    {
      name: 'otp',
      wide: true,
      show: (d) => html`<div class="stack"><dz-otp label=${d.code} help=${d.codeHelp} length="6" @complete=${check}></dz-otp></div>`,
    },
    {
      name: 'select',
      show: (d) => html`<dz-select label=${d.city} placeholder=${d.cityPlace}><dz-option value="cairo">${d.c1}</dz-option><dz-option value="riyadh">${d.c2}</dz-option><dz-option value="dubai">${d.c3}</dz-option><dz-option value="casa">${d.c4}</dz-option></dz-select>`,
    },
    {
      name: 'radio',
      show: (d) => html`<dz-radio-group label=${d.ship} value="express"><dz-radio value="standard" help=${d.r1h}>${d.r1}</dz-radio><dz-radio value="express" help=${d.r2h}>${d.r2}</dz-radio></dz-radio-group>`,
    },
    {
      name: 'checkbox',
      show: (d) => html`<div class="stack tight"><dz-checkbox checked>${d.agree}</dz-checkbox><dz-checkbox>${d.gift}</dz-checkbox></div>`,
    },
    { name: 'switch', show: (d) => html`<dz-switch checked>${d.quiet}</dz-switch>` },
    {
      name: 'slider',
      show: (d) => html`<dz-slider shown label=${d.budget} value="60" unit="%"></dz-slider>`,
    },
    { name: 'stepper', show: (d) => html`<dz-stepper label=${d.amount} value="2" min="1" max="9"></dz-stepper>` },
    { name: 'rating', show: (d) => html`<div class="stack tight"><dz-rating label=${d.rate} value="4"></dz-rating></div>` },
    { name: 'textarea', show: (d) => html`<dz-textarea label=${d.note} placeholder=${d.notePlace}></dz-textarea>` },
    {
      name: 'file-drop',
      show: (d) => html`<dz-file-drop label=${d.dropLabel} text=${d.dropHead} help=${d.dropText} accept=".pdf,image/*" limit="10" multiple></dz-file-drop>`,
    },
  ],
  data: [
    {
      name: 'stat-card',
      wide: true,
      show: (d) => html`<div class="pair">
        <dz-stat-card heading=${d.sales} value="48200" was="41900" format="currency" currency="USD" text=${d.since} values="28,31,30,36,34,41,39,48">${icon(pictures.chart)}</dz-stat-card>
        <dz-stat-card heading=${d.complaints} value="14" was="23" good="down" text=${d.since} values="26,24,25,21,23,18,16,14">${icon(pictures.mail)}</dz-stat-card>
      </div>`,
    },
    {
      name: 'card',
      show: (d) => html`<dz-card look="outline"><img slot="media" src="./studio.webp" alt="" width="640" height="400" loading="lazy" /><h3 slot="title">${d.cardHead}</h3><p slot="subtitle">${d.cardPrice}</p><p>${d.cardText}</p><dz-button slot="footer" variant="accent" size="medium">${d.add}</dz-button></dz-card>`,
    },
    {
      name: 'timeline',
      show: (d) => html`<dz-timeline><dz-timeline-item heading=${d.tl1} time=${d.h1}></dz-timeline-item><dz-timeline-item heading=${d.tl2} time=${d.h2}></dz-timeline-item><dz-timeline-item heading=${d.tl3} time=${d.now2} text=${d.tl3t} status="current"></dz-timeline-item><dz-timeline-item heading=${d.tl4} status="next"></dz-timeline-item></dz-timeline>`,
    },
    {
      name: 'empty-state',
      show: (d) => html`<dz-empty-state picture="inbox" heading=${d.emptyHead} text=${d.emptyText}><dz-button slot="actions" variant="accent" size="medium">${d.emptyGo}</dz-button></dz-empty-state>`,
    },
    { name: 'ring', show: (d) => html`<div class="row"><dz-ring value="72" label=${d.goal} size="large">72%</dz-ring><dz-ring value="5" max="8" label=${d.goal} tone="success">5/8</dz-ring></div>` },
    {
      name: 'number', wide: true,
      show: () => html`<div class="big"><dz-number value="128450" format="money" currency="USD"></dz-number><dz-number value="18.4" format="percent"></dz-number><dz-number value="2600000" format="short"></dz-number></div>`,
    },
    {
      name: 'avatar',
      show: () => html`<div class="row"><dz-avatar name="Salma Adel" size="large" color="blue"></dz-avatar><dz-avatar name="Omar Said" color="orange"></dz-avatar><dz-avatar name="ليلى حسن" color="green"></dz-avatar><dz-avatar name="Nour Aziz" size="small"></dz-avatar></div>`,
    },
    {
      name: 'badge',
      show: (d) => html`<div class="row"><dz-badge variant="success">${d.active}</dz-badge><dz-badge>${d.draft}</dz-badge><dz-badge variant="warning">${d.late}</dz-badge><dz-badge variant="primary" look="solid">${d.fresh}</dz-badge></div>`,
    },
    { name: 'tag', show: (d) => html`<div class="row"><dz-tag removable>${d.f1}</dz-tag><dz-tag removable>${d.f2}</dz-tag><dz-tag>${d.f3}</dz-tag></div>` },
    { name: 'skeleton', show: () => html`<div class="stack"><dz-skeleton shape="list"></dz-skeleton></div>` },
  ],
  feedback: [
    {
      name: 'message',
      wide: true,
      show: (d) => html`<div class="stack"><dz-message variant="success" heading=${d.msgHead} closable>${d.msg}</dz-message><dz-message variant="warning" heading=${d.warnHead}>${d.warn}<dz-button slot="actions" size="medium" variant="secondary" look="outline">${d.renew}</dz-button></dz-message></div>`,
    },
    {
      name: 'toast',
      show: (d) => html`<dz-button variant="secondary" size="medium" @click=${() => toast({ heading: d.toastHead, text: d.toastText, variant: 'success', action: { label: d.undo, run: () => undefined } })}>${d.toastGo}</dz-button>`,
    },
    {
      name: 'dialog',
      show: (d) => html`<dz-button variant="secondary" size="medium" @click=${(event: Event) => dialogOf(event)?.show()}>${d.dialogGo}</dz-button>
        <dz-dialog heading=${d.dialogHead}>${d.dialogText}
          <dz-button slot="footer" size="medium" variant="secondary" @click=${(event: Event) => dialogOf(event)?.close()}>${d.keep}</dz-button><dz-button slot="footer" size="medium" variant="destructive" @click=${(event: Event) => dialogOf(event)?.close()}>${d.remove}</dz-button>
        </dz-dialog>`,
    },
    { name: 'progress', wide: true, show: (d) => html`<dz-progress label=${d.upload} value="64"></dz-progress>` },
    { name: 'tooltip', show: (d) => html`<dz-tooltip text=${d.tip}><dz-button variant="secondary" size="medium">${d.tipGo}</dz-button></dz-tooltip>` },
    { name: 'spinner', show: () => html`<div class="row"><dz-spinner size="large"></dz-spinner><dz-spinner></dz-spinner><dz-spinner size="small"></dz-spinner></div>` },
  ],
};
export { line };
