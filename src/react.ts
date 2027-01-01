// The same components for React. Options are props, events are onChange, onClose and so on, and the words go between the tags.
import * as React from 'react';
import { createComponent } from '@lit/react';
import type { EventName } from '@lit/react';
import * as dz from './index.js';

export { toast } from './index.js';
export type { ToastOptions } from './index.js';

/** An event that knows its component, so that `event.target.value` has a type. */
type From<T> = Event & { readonly target: T };

export const DzAccordion = createComponent({ react: React, tagName: 'dz-accordion', elementClass: dz.DzAccordion, events: { onToggle: 'toggle' as EventName<From<dz.DzAccordion>> } });
export const DzAvatar = createComponent({ react: React, tagName: 'dz-avatar', elementClass: dz.DzAvatar });
export const DzBadge = createComponent({ react: React, tagName: 'dz-badge', elementClass: dz.DzBadge });
export const DzBreadcrumb = createComponent({ react: React, tagName: 'dz-breadcrumb', elementClass: dz.DzBreadcrumb });
export const DzButton = createComponent({ react: React, tagName: 'dz-button', elementClass: dz.DzButton });
export const DzCard = createComponent({ react: React, tagName: 'dz-card', elementClass: dz.DzCard });
export const DzCheckbox = createComponent({ react: React, tagName: 'dz-checkbox', elementClass: dz.DzCheckbox, events: { onInput: 'input' as EventName<From<dz.DzCheckbox>>, onChange: 'change' as EventName<From<dz.DzCheckbox>> } });
export const DzDialog = createComponent({ react: React, tagName: 'dz-dialog', elementClass: dz.DzDialog, events: { onClose: 'close' as EventName<From<dz.DzDialog>> } });
export const DzEmptyState = createComponent({ react: React, tagName: 'dz-empty-state', elementClass: dz.DzEmptyState });
export const DzFileDrop = createComponent({ react: React, tagName: 'dz-file-drop', elementClass: dz.DzFileDrop, events: { onInput: 'input' as EventName<From<dz.DzFileDrop>>, onChange: 'change' as EventName<From<dz.DzFileDrop>> } });
export const DzInput = createComponent({ react: React, tagName: 'dz-input', elementClass: dz.DzInput, events: { onInput: 'input' as EventName<From<dz.DzInput>>, onChange: 'change' as EventName<From<dz.DzInput>> } });
export const DzMenu = createComponent({ react: React, tagName: 'dz-menu', elementClass: dz.DzMenu });
export const DzMenuItem = createComponent({ react: React, tagName: 'dz-menu-item', elementClass: dz.DzMenuItem });
export const DzMessage = createComponent({ react: React, tagName: 'dz-message', elementClass: dz.DzMessage, events: { onClose: 'close' as EventName<From<dz.DzMessage>> } });
export const DzNumber = createComponent({ react: React, tagName: 'dz-number', elementClass: dz.DzNumber });
export const DzOption = createComponent({ react: React, tagName: 'dz-option', elementClass: dz.DzOption });
export const DzOtp = createComponent({ react: React, tagName: 'dz-otp', elementClass: dz.DzOtp, events: { onComplete: 'complete' as EventName<From<dz.DzOtp>>, onInput: 'input' as EventName<From<dz.DzOtp>>, onChange: 'change' as EventName<From<dz.DzOtp>> } });
export const DzPagination = createComponent({ react: React, tagName: 'dz-pagination', elementClass: dz.DzPagination, events: { onChange: 'change' as EventName<From<dz.DzPagination>> } });
export const DzProgress = createComponent({ react: React, tagName: 'dz-progress', elementClass: dz.DzProgress });
export const DzRadio = createComponent({ react: React, tagName: 'dz-radio', elementClass: dz.DzRadio });
export const DzRadioGroup = createComponent({ react: React, tagName: 'dz-radio-group', elementClass: dz.DzRadioGroup, events: { onInput: 'input' as EventName<From<dz.DzRadioGroup>>, onChange: 'change' as EventName<From<dz.DzRadioGroup>> } });
export const DzRating = createComponent({ react: React, tagName: 'dz-rating', elementClass: dz.DzRating, events: { onInput: 'input' as EventName<From<dz.DzRating>>, onChange: 'change' as EventName<From<dz.DzRating>> } });
export const DzRing = createComponent({ react: React, tagName: 'dz-ring', elementClass: dz.DzRing });
export const DzSegment = createComponent({ react: React, tagName: 'dz-segment', elementClass: dz.DzSegment });
export const DzSegmented = createComponent({ react: React, tagName: 'dz-segmented', elementClass: dz.DzSegmented, events: { onInput: 'input' as EventName<From<dz.DzSegmented>>, onChange: 'change' as EventName<From<dz.DzSegmented>> } });
export const DzSelect = createComponent({ react: React, tagName: 'dz-select', elementClass: dz.DzSelect, events: { onInput: 'input' as EventName<From<dz.DzSelect>>, onChange: 'change' as EventName<From<dz.DzSelect>> } });
export const DzSkeleton = createComponent({ react: React, tagName: 'dz-skeleton', elementClass: dz.DzSkeleton });
export const DzSlider = createComponent({ react: React, tagName: 'dz-slider', elementClass: dz.DzSlider, events: { onInput: 'input' as EventName<From<dz.DzSlider>>, onChange: 'change' as EventName<From<dz.DzSlider>> } });
export const DzSpinner = createComponent({ react: React, tagName: 'dz-spinner', elementClass: dz.DzSpinner });
export const DzStatCard = createComponent({ react: React, tagName: 'dz-stat-card', elementClass: dz.DzStatCard });
export const DzStep = createComponent({ react: React, tagName: 'dz-step', elementClass: dz.DzStep });
export const DzStepper = createComponent({ react: React, tagName: 'dz-stepper', elementClass: dz.DzStepper, events: { onInput: 'input' as EventName<From<dz.DzStepper>>, onChange: 'change' as EventName<From<dz.DzStepper>> } });
export const DzSteps = createComponent({ react: React, tagName: 'dz-steps', elementClass: dz.DzSteps });
export const DzSwitch = createComponent({ react: React, tagName: 'dz-switch', elementClass: dz.DzSwitch, events: { onInput: 'input' as EventName<From<dz.DzSwitch>>, onChange: 'change' as EventName<From<dz.DzSwitch>> } });
export const DzTab = createComponent({ react: React, tagName: 'dz-tab', elementClass: dz.DzTab });
export const DzTabPanel = createComponent({ react: React, tagName: 'dz-tab-panel', elementClass: dz.DzTabPanel });
export const DzTabs = createComponent({ react: React, tagName: 'dz-tabs', elementClass: dz.DzTabs, events: { onChange: 'change' as EventName<From<dz.DzTabs>> } });
export const DzTag = createComponent({ react: React, tagName: 'dz-tag', elementClass: dz.DzTag, events: { onRemove: 'remove' as EventName<From<dz.DzTag>> } });
export const DzTextarea = createComponent({ react: React, tagName: 'dz-textarea', elementClass: dz.DzTextarea, events: { onInput: 'input' as EventName<From<dz.DzTextarea>>, onChange: 'change' as EventName<From<dz.DzTextarea>> } });
export const DzTimeline = createComponent({ react: React, tagName: 'dz-timeline', elementClass: dz.DzTimeline });
export const DzTimelineItem = createComponent({ react: React, tagName: 'dz-timeline-item', elementClass: dz.DzTimelineItem });
export const DzToaster = createComponent({ react: React, tagName: 'dz-toaster', elementClass: dz.DzToaster });
export const DzTooltip = createComponent({ react: React, tagName: 'dz-tooltip', elementClass: dz.DzTooltip });
