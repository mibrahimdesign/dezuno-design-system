import type { EventName } from '@lit/react';
import * as dz from './index.js';
export { toast } from './index.js';
export type { ToastOptions } from './index.js';
/** An event that knows its component, so that `event.target.value` has a type. */
type From<T> = Event & {
    readonly target: T;
};
export declare const DzAccordion: import("@lit/react").ReactWebComponent<dz.DzAccordion, {
    onToggle: EventName<From<dz.DzAccordion>>;
}>;
export declare const DzAvatar: import("@lit/react").ReactWebComponent<dz.DzAvatar, {}>;
export declare const DzBadge: import("@lit/react").ReactWebComponent<dz.DzBadge, {}>;
export declare const DzBreadcrumb: import("@lit/react").ReactWebComponent<dz.DzBreadcrumb, {}>;
export declare const DzButton: import("@lit/react").ReactWebComponent<dz.DzButton, {}>;
export declare const DzCard: import("@lit/react").ReactWebComponent<dz.DzCard, {}>;
export declare const DzCheckbox: import("@lit/react").ReactWebComponent<dz.DzCheckbox, {
    onInput: EventName<From<dz.DzCheckbox>>;
    onChange: EventName<From<dz.DzCheckbox>>;
}>;
export declare const DzDialog: import("@lit/react").ReactWebComponent<dz.DzDialog, {
    onClose: EventName<From<dz.DzDialog>>;
}>;
export declare const DzEmptyState: import("@lit/react").ReactWebComponent<dz.DzEmptyState, {}>;
export declare const DzFileDrop: import("@lit/react").ReactWebComponent<dz.DzFileDrop, {
    onInput: EventName<From<dz.DzFileDrop>>;
    onChange: EventName<From<dz.DzFileDrop>>;
}>;
export declare const DzInput: import("@lit/react").ReactWebComponent<dz.DzInput, {
    onInput: EventName<From<dz.DzInput>>;
    onChange: EventName<From<dz.DzInput>>;
}>;
export declare const DzMenu: import("@lit/react").ReactWebComponent<dz.DzMenu, {}>;
export declare const DzMenuItem: import("@lit/react").ReactWebComponent<dz.DzMenuItem, {}>;
export declare const DzMessage: import("@lit/react").ReactWebComponent<dz.DzMessage, {
    onClose: EventName<From<dz.DzMessage>>;
}>;
export declare const DzNumber: import("@lit/react").ReactWebComponent<dz.DzNumber, {}>;
export declare const DzOption: import("@lit/react").ReactWebComponent<dz.DzOption, {}>;
export declare const DzOtp: import("@lit/react").ReactWebComponent<dz.DzOtp, {
    onComplete: EventName<From<dz.DzOtp>>;
    onInput: EventName<From<dz.DzOtp>>;
    onChange: EventName<From<dz.DzOtp>>;
}>;
export declare const DzPagination: import("@lit/react").ReactWebComponent<dz.DzPagination, {
    onChange: EventName<From<dz.DzPagination>>;
}>;
export declare const DzProgress: import("@lit/react").ReactWebComponent<dz.DzProgress, {}>;
export declare const DzRadio: import("@lit/react").ReactWebComponent<dz.DzRadio, {}>;
export declare const DzRadioGroup: import("@lit/react").ReactWebComponent<dz.DzRadioGroup, {
    onInput: EventName<From<dz.DzRadioGroup>>;
    onChange: EventName<From<dz.DzRadioGroup>>;
}>;
export declare const DzRating: import("@lit/react").ReactWebComponent<dz.DzRating, {
    onInput: EventName<From<dz.DzRating>>;
    onChange: EventName<From<dz.DzRating>>;
}>;
export declare const DzRing: import("@lit/react").ReactWebComponent<dz.DzRing, {}>;
export declare const DzSegment: import("@lit/react").ReactWebComponent<dz.DzSegment, {}>;
export declare const DzSegmented: import("@lit/react").ReactWebComponent<dz.DzSegmented, {
    onInput: EventName<From<dz.DzSegmented>>;
    onChange: EventName<From<dz.DzSegmented>>;
}>;
export declare const DzSelect: import("@lit/react").ReactWebComponent<dz.DzSelect, {
    onInput: EventName<From<dz.DzSelect>>;
    onChange: EventName<From<dz.DzSelect>>;
}>;
export declare const DzSkeleton: import("@lit/react").ReactWebComponent<dz.DzSkeleton, {}>;
export declare const DzSlider: import("@lit/react").ReactWebComponent<dz.DzSlider, {
    onInput: EventName<From<dz.DzSlider>>;
    onChange: EventName<From<dz.DzSlider>>;
}>;
export declare const DzSpinner: import("@lit/react").ReactWebComponent<dz.DzSpinner, {}>;
export declare const DzStatCard: import("@lit/react").ReactWebComponent<dz.DzStatCard, {}>;
export declare const DzStep: import("@lit/react").ReactWebComponent<dz.DzStep, {}>;
export declare const DzStepper: import("@lit/react").ReactWebComponent<dz.DzStepper, {
    onInput: EventName<From<dz.DzStepper>>;
    onChange: EventName<From<dz.DzStepper>>;
}>;
export declare const DzSteps: import("@lit/react").ReactWebComponent<dz.DzSteps, {}>;
export declare const DzSwitch: import("@lit/react").ReactWebComponent<dz.DzSwitch, {
    onInput: EventName<From<dz.DzSwitch>>;
    onChange: EventName<From<dz.DzSwitch>>;
}>;
export declare const DzTab: import("@lit/react").ReactWebComponent<dz.DzTab, {}>;
export declare const DzTabPanel: import("@lit/react").ReactWebComponent<dz.DzTabPanel, {}>;
export declare const DzTabs: import("@lit/react").ReactWebComponent<dz.DzTabs, {
    onChange: EventName<From<dz.DzTabs>>;
}>;
export declare const DzTag: import("@lit/react").ReactWebComponent<dz.DzTag, {
    onRemove: EventName<From<dz.DzTag>>;
}>;
export declare const DzTextarea: import("@lit/react").ReactWebComponent<dz.DzTextarea, {
    onInput: EventName<From<dz.DzTextarea>>;
    onChange: EventName<From<dz.DzTextarea>>;
}>;
export declare const DzTimeline: import("@lit/react").ReactWebComponent<dz.DzTimeline, {}>;
export declare const DzTimelineItem: import("@lit/react").ReactWebComponent<dz.DzTimelineItem, {}>;
export declare const DzToaster: import("@lit/react").ReactWebComponent<dz.DzToaster, {}>;
export declare const DzTooltip: import("@lit/react").ReactWebComponent<dz.DzTooltip, {}>;
