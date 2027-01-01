# Every component and its options

[العربية](COMPONENTS.ar.md) · [Back to the start](README.md)

Each part below shows what the component is for, its code, and every option it has. On the page of this project you can also press the name of a component and turn its options on by hand, while the code follows.

## How to turn on an option

An option is written on the tag. There are three kinds:

| Kind | In HTML | In React |
| --- | --- | --- |
| **on / off** | Write its name: `<dz-button loading>`. Leave it out to turn it off. | `<DzButton loading>` or `loading={busy}` |
| **choice** | One of the words in the table: `size="small"` | `size="small"` |
| **text, number** | `label="City"`, `value="60"` | `label="City"`, `value={60}` |

Later, from your code, every option is a property of the same name:

```js
const button = document.querySelector('dz-button');
button.loading = true;
```

A **slot** is a place inside a component for something of your own, such as an icon. An **event** tells your page what people did. In React an event is a prop with "on" before it: `change` is `onChange`, `complete` is `onComplete`.

```js
document.querySelector('dz-select').addEventListener('change', (event) => {
  console.log(event.target.value);
});
```

## Contents

- **Actions and ways**: [button](#button) · [segmented](#segmented) · [menu](#menu) · [tabs](#tabs) · [accordion](#accordion) · [steps](#steps) · [pagination](#pagination) · [breadcrumb](#breadcrumb)
- **Forms**: [input](#input) · [otp](#otp) · [select](#select) · [radio](#radio) · [checkbox](#checkbox) · [switch](#switch) · [slider](#slider) · [stepper](#stepper) · [rating](#rating) · [textarea](#textarea) · [file-drop](#file-drop)
- **Showing things**: [stat-card](#stat-card) · [card](#card) · [timeline](#timeline) · [empty-state](#empty-state) · [ring](#ring) · [number](#number) · [avatar](#avatar) · [badge](#badge) · [tag](#tag) · [skeleton](#skeleton)
- **Answers**: [message](#message) · [toast](#toast) · [dialog](#dialog) · [progress](#progress) · [tooltip](#tooltip) · [spinner](#spinner)

## Actions and ways

### button

Does something on this page. To go to another page, use a link.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/button-dark.webp"><img src="assets/parts/button-light.webp" alt="" width="564"></picture>

```html
<dz-button variant="accent" size="large">Save changes</dz-button>
```

<details><summary>The same in React</summary>

```jsx
import { DzButton } from 'dezuno-design-system/react';

export const Example = () => (
  <DzButton variant="accent" size="large">Save changes</DzButton>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `variant` | `primary` `accent` `secondary` `destructive` | `primary` | How important it is. "accent" wears your color |
| `look` | `fill` `outline` `subtle` | `fill` | Full, only a line, or only words |
| `size` | `small` `medium` `large` | `large` | How large it is |
| `loading` | on / off | off | Busy: a turning sign, and no second press |
| `disabled` | on / off | off | Switched off |
| `block` | on / off | off | As wide as its place |
| `type` | `button` `submit` `reset` | `button` | What it does to the form around it |
| `label` | text |  | A name for screen readers, when it shows only an icon |

| Slot | What goes there |
| --- | --- |
| `start` | An icon before the words |
| `end` | An icon after the words |

| Event | When |
| --- | --- |
| `click` | Pressed |

### segmented

One choice out of two to five, all in sight.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/segmented-dark.webp"><img src="assets/parts/segmented-light.webp" alt="" width="262"></picture>

```html
<dz-segmented value="week" label="Period">
  <dz-segment value="day">Day</dz-segment>
  <dz-segment value="week">Week</dz-segment>
  <dz-segment value="month">Month</dz-segment>
</dz-segmented>
```

<details><summary>The same in React</summary>

```jsx
import { DzSegment, DzSegmented } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSegmented value="week" label="Period">
    <DzSegment value="day">Day</DzSegment>
    <DzSegment value="week">Week</DzSegment>
    <DzSegment value="month">Month</DzSegment>
  </DzSegmented>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `value` | text |  | The value of the chosen segment |
| `label` | text |  | Its name for screen readers |

**`<dz-segment>`**

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `value` | text |  | Its value |
| `disabled` | on / off | off | Cannot be chosen |

| Slot | What goes there |
| --- | --- |
| `start` | An icon before the words |

| Event | When |
| --- | --- |
| `input` | At every change, while people still type or drag |
| `change` | When the new value is settled |

### menu

A short list of actions behind a button.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/menu-dark.webp"><img src="assets/parts/menu-light.webp" alt="" width="304"></picture>

```html
<dz-menu label="Options">
  <dz-button slot="trigger" variant="secondary">Options</dz-button>
  <dz-menu-item id="rename">Rename</dz-menu-item>
  <dz-menu-item variant="destructive">Delete</dz-menu-item>
</dz-menu>

<script type="module">
  document.querySelector("#rename").addEventListener("click", () => {
    console.log("Rename was chosen");
  });
</script>
```

<details><summary>The same in React</summary>

```jsx
import { DzButton, DzMenu, DzMenuItem } from 'dezuno-design-system/react';

export const Example = () => (
  <DzMenu label="Options">
    <DzButton slot="trigger" variant="secondary">Options</DzButton>
    <DzMenuItem id="rename">Rename</DzMenuItem>
    <DzMenuItem variant="destructive">Delete</DzMenuItem>
  </DzMenu>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `open` | on / off | off | Open or closed. Also show() and close() |
| `label` | text |  | Its name for screen readers |

**`<dz-menu-item>`**

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `variant` | `default` `destructive` | `default` | For what cannot be taken back |
| `disabled` | on / off | off | Cannot be chosen |

| Slot | What goes there |
| --- | --- |
| `start` | An icon before the words |
| `end` | An icon after the words |

| Slot | What goes there |
| --- | --- |
| `trigger` | The button that opens it |

| Event | When |
| --- | --- |
| `click` | On the item that was chosen |

### tabs

Parts of one page, one at a time. A tab and its panel have the same value.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/tabs-dark.webp"><img src="assets/parts/tabs-light.webp" alt="" width="434"></picture>

```html
<dz-tabs value="overview" label="Project">
  <dz-tab value="overview">Overview</dz-tab>
  <dz-tab value="files">Files</dz-tab>
  <dz-tab-panel value="overview">The launch is on track.</dz-tab-panel>
  <dz-tab-panel value="files">12 files.</dz-tab-panel>
</dz-tabs>
```

<details><summary>The same in React</summary>

```jsx
import { DzTab, DzTabPanel, DzTabs } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTabs value="overview" label="Project">
    <DzTab value="overview">Overview</DzTab>
    <DzTab value="files">Files</DzTab>
    <DzTabPanel value="overview">The launch is on track.</DzTabPanel>
    <DzTabPanel value="files">12 files.</DzTabPanel>
  </DzTabs>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `value` | text |  | The value of the open tab |
| `label` | text |  | Its name for screen readers |

**`<dz-tab>`**

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `value` | text |  | Joins it to its panel |
| `disabled` | on / off | off | Cannot be opened |

**`<dz-tab-panel>`**

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `value` | text |  | The value of its tab |

| Event | When |
| --- | --- |
| `change` | When the new value is settled |

### accordion

A heading that opens its text.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/accordion-dark.webp"><img src="assets/parts/accordion-light.webp" alt="" width="434"></picture>

```html
<dz-accordion heading="Does it work in Arabic?" open>
  Yes. Set dir="rtl" on the page.
</dz-accordion>
```

<details><summary>The same in React</summary>

```jsx
import { DzAccordion } from 'dezuno-design-system/react';

export const Example = () => (
  <DzAccordion heading="Does it work in Arabic?" open>
    Yes. Set dir="rtl" on the page.
  </DzAccordion>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `heading` | text |  | The words that are always seen |
| `open` | on / off | off | Open or closed |
| `name` | text |  | Those with one name close each other |

| Event | When |
| --- | --- |
| `toggle` | Opened or closed |

### steps

Where people are in a task with several parts.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/steps-dark.webp"><img src="assets/parts/steps-light.webp" alt="" width="530"></picture>

```html
<dz-steps current="2" label="Order">
  <dz-step heading="Cart" help="Three things"></dz-step>
  <dz-step heading="Address" help="Where to send it"></dz-step>
  <dz-step heading="Payment"></dz-step>
</dz-steps>
```

<details><summary>The same in React</summary>

```jsx
import { DzStep, DzSteps } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSteps current={2} label="Order">
    <DzStep heading="Cart" help="Three things"></DzStep>
    <DzStep heading="Address" help="Where to send it"></DzStep>
    <DzStep heading="Payment"></DzStep>
  </DzSteps>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `current` | number | `1` | The open step, from 1. One more than the last: all done |
| `label` | text |  | Its name for screen readers |

**`<dz-step>`**

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `heading` | text |  | Its name |
| `help` | text |  | A short line under it |

### pagination

The pages of a long list.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/pagination-dark.webp"><img src="assets/parts/pagination-light.webp" alt="" width="442"></picture>

```html
<dz-pagination page="2" pages="12"></dz-pagination>
```

<details><summary>The same in React</summary>

```jsx
import { DzPagination } from 'dezuno-design-system/react';

export const Example = () => (
  <DzPagination page={2} pages={12}></DzPagination>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `page` | number | `1` | The open page |
| `pages` | number | `1` | How many there are |
| `label` | text |  | Its name for screen readers |

| Event | When |
| --- | --- |
| `change` | Another page was chosen: read page |

### breadcrumb

The way from the home page to here. The last one is this page.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/breadcrumb-dark.webp"><img src="assets/parts/breadcrumb-light.webp" alt="" width="302"></picture>

```html
<dz-breadcrumb>
  <a href="/">Home</a>
  <a href="/projects">Projects</a>
  <span>Spring launch</span>
</dz-breadcrumb>
```

<details><summary>The same in React</summary>

```jsx
import { DzBreadcrumb } from 'dezuno-design-system/react';

export const Example = () => (
  <DzBreadcrumb>
    <a href="/">Home</a>
    <a href="/projects">Projects</a>
    <span>Spring launch</span>
  </DzBreadcrumb>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `label` | text |  | Its name for screen readers |

## Forms

### input

One line of text.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/input-dark.webp"><img src="assets/parts/input-light.webp" alt="" width="434"></picture>

```html
<dz-input label="Email" type="email" name="email" help="For the receipt only." placeholder="salma@example.com"></dz-input>
```

<details><summary>The same in React</summary>

```jsx
import { DzInput } from 'dezuno-design-system/react';

export const Example = () => (
  <DzInput label="Email" type="email" name="email" help="For the receipt only." placeholder="salma@example.com"></DzInput>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `label` | text |  | The words above the field |
| `help` | text |  | One line under the field |
| `error` | text |  | Shows the field as wrong, with this sentence |
| `name` | text |  | The name the form sends |
| `required` | on / off | off | The form waits until it is filled |
| `disabled` | on / off | off | Switched off |
| `value` | text |  | What is written |
| `type` | `text` `email` `password` `search` `tel` `url` `number` | `text` | What is asked for, and the keyboard of the phone |
| `placeholder` | text |  | An example in the empty field |
| `size` | `small` `medium` `large` | `medium` | How large it is |
| `readonly` | on / off | off | Can be read and copied, not changed |
| `autocomplete` | text |  | What the browser may fill in. Write "off" or "new-password" for secrets |
| `pattern` | text |  | A rule for the whole value, as in HTML |
| `minlength` | number |  | The fewest letters |
| `maxlength` | number |  | The most letters |

| Slot | What goes there |
| --- | --- |
| `start` | An icon before the words |
| `end` | An icon after the words |

| Event | When |
| --- | --- |
| `input` | At every change, while people still type or drag |
| `change` | When the new value is settled |

### otp

A code from a message. It shows what your server answers, and never decides by itself.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/otp-dark.webp"><img src="assets/parts/otp-light.webp" alt="" width="378"></picture>

```html
<dz-otp label="Code from your phone" name="code" length="6"></dz-otp>

<script type="module">
  const field = document.querySelector("dz-otp");
  field.addEventListener("complete", () => {
    field.state = "checking";
    // Ask your server here. This only shows the answer.
    setTimeout(() => {
      field.state = field.value === "482913" ? "right" : "wrong";
    }, 900);
  });
</script>
```

<details><summary>The same in React</summary>

```jsx
import { DzOtp } from 'dezuno-design-system/react';

export const Example = () => (
  <DzOtp label="Code from your phone" name="code" length={6}></DzOtp>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `label` | text |  | The words above the field |
| `help` | text |  | One line under the field |
| `error` | text |  | Shows the field as wrong, with this sentence |
| `name` | text |  | The name the form sends |
| `required` | on / off | off | The form waits until it is filled |
| `disabled` | on / off | off | Switched off |
| `state` | `checking` `right` `wrong` |  | What you know about the code |
| `message` | text |  | Said under the field together with the state |
| `length` | number | `6` | How many digits |
| `value` | text |  | The digits so far |

| Event | When |
| --- | --- |
| `complete` | The last digit is in |
| `input` | At every change, while people still type or drag |
| `change` | When the new value is settled |

### select

One choice out of many.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/select-dark.webp"><img src="assets/parts/select-light.webp" alt="" width="434"></picture>

```html
<dz-select label="City" name="city" placeholder="Choose a city">
  <dz-option value="cairo">Cairo</dz-option>
  <dz-option value="riyadh">Riyadh</dz-option>
</dz-select>
```

<details><summary>The same in React</summary>

```jsx
import { DzOption, DzSelect } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSelect label="City" name="city" placeholder="Choose a city">
    <DzOption value="cairo">Cairo</DzOption>
    <DzOption value="riyadh">Riyadh</DzOption>
  </DzSelect>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `label` | text |  | The words above the field |
| `help` | text |  | One line under the field |
| `error` | text |  | Shows the field as wrong, with this sentence |
| `name` | text |  | The name the form sends |
| `required` | on / off | off | The form waits until it is filled |
| `disabled` | on / off | off | Switched off |
| `value` | text |  | The value of the chosen option |
| `placeholder` | text |  | Shown until something is chosen |
| `size` | `small` `medium` `large` | `medium` | How large it is |

**`<dz-option>`**

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `value` | text |  | Its value |
| `disabled` | on / off | off | Cannot be chosen |

| Slot | What goes there |
| --- | --- |
| `start` | An icon before the words |

| Event | When |
| --- | --- |
| `input` | At every change, while people still type or drag |
| `change` | When the new value is settled |

### radio

One choice out of a few, with room for an explanation.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/radio-dark.webp"><img src="assets/parts/radio-light.webp" alt="" width="242"></picture>

```html
<dz-radio-group label="Delivery" name="delivery" value="express">
  <dz-radio value="standard" help="Three to five days, free">Standard</dz-radio>
  <dz-radio value="express" help="Tomorrow, $6">Express</dz-radio>
</dz-radio-group>
```

<details><summary>The same in React</summary>

```jsx
import { DzRadio, DzRadioGroup } from 'dezuno-design-system/react';

export const Example = () => (
  <DzRadioGroup label="Delivery" name="delivery" value="express">
    <DzRadio value="standard" help="Three to five days, free">Standard</DzRadio>
    <DzRadio value="express" help="Tomorrow, $6">Express</DzRadio>
  </DzRadioGroup>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `label` | text |  | The words above the field |
| `help` | text |  | One line under the field |
| `error` | text |  | Shows the field as wrong, with this sentence |
| `name` | text |  | The name the form sends |
| `required` | on / off | off | The form waits until it is filled |
| `disabled` | on / off | off | Switched off |
| `value` | text |  | The value of the chosen radio |

**`<dz-radio>`**

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `value` | text |  | Its value |
| `help` | text |  | A line under its words |
| `disabled` | on / off | off | Cannot be chosen |
| `checked` | on / off | off | Chosen. The group looks after it |

| Event | When |
| --- | --- |
| `input` | At every change, while people still type or drag |
| `change` | When the new value is settled |

### checkbox

Yes or no, or several out of a list. Its words go between the tags.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/checkbox-dark.webp"><img src="assets/parts/checkbox-light.webp" alt="" width="290"></picture>

```html
<dz-checkbox name="letter" checked>Send me the monthly letter</dz-checkbox>
```

<details><summary>The same in React</summary>

```jsx
import { DzCheckbox } from 'dezuno-design-system/react';

export const Example = () => (
  <DzCheckbox name="letter" checked>Send me the monthly letter</DzCheckbox>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `checked` | on / off | off | On or off |
| `indeterminate` | on / off | off | Some of what it stands for, not all |
| `value` | text | `on` | What the form sends when it is on |
| `help` | text |  | One line under the field |
| `error` | text |  | Shows the field as wrong, with this sentence |
| `name` | text |  | The name the form sends |
| `required` | on / off | off | The form waits until it is filled |
| `disabled` | on / off | off | Switched off |
| `label` | text |  | Its name for screen readers |

| Event | When |
| --- | --- |
| `input` | At every change, while people still type or drag |
| `change` | When the new value is settled |

### switch

Turns a setting on or off at once.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/switch-dark.webp"><img src="assets/parts/switch-light.webp" alt="" width="242"></picture>

```html
<dz-switch name="quiet" checked>Quiet hours</dz-switch>
```

<details><summary>The same in React</summary>

```jsx
import { DzSwitch } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSwitch name="quiet" checked>Quiet hours</DzSwitch>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `checked` | on / off | off | On or off |
| `value` | text | `on` | What the form sends when it is on |
| `help` | text |  | One line under the field |
| `error` | text |  | Shows the field as wrong, with this sentence |
| `name` | text |  | The name the form sends |
| `required` | on / off | off | The form waits until it is filled |
| `disabled` | on / off | off | Switched off |
| `label` | text |  | Its name for screen readers |

| Event | When |
| --- | --- |
| `input` | At every change, while people still type or drag |
| `change` | When the new value is settled |

### slider

A value that need not be exact.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/slider-dark.webp"><img src="assets/parts/slider-light.webp" alt="" width="434"></picture>

```html
<dz-slider label="Budget" name="budget" value="60" unit="%" shown></dz-slider>
```

<details><summary>The same in React</summary>

```jsx
import { DzSlider } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSlider label="Budget" name="budget" value={60} unit="%" shown></DzSlider>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `label` | text |  | The words above the field |
| `help` | text |  | One line under the field |
| `error` | text |  | Shows the field as wrong, with this sentence |
| `name` | text |  | The name the form sends |
| `required` | on / off | off | The form waits until it is filled |
| `disabled` | on / off | off | Switched off |
| `value` | number | `0` | Where it stands |
| `min` | number | `0` | The smallest value |
| `max` | number | `100` | The largest value |
| `step` | number | `1` | How far one step goes |
| `shown` | on / off | off | Writes the value beside the label |
| `unit` | text |  | Written after the number |

| Event | When |
| --- | --- |
| `input` | At every change, while people still type or drag |
| `change` | When the new value is settled |

### stepper

A small number, such as how many.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/stepper-dark.webp"><img src="assets/parts/stepper-light.webp" alt="" width="242"></picture>

```html
<dz-stepper label="Quantity" name="count" value="2" min="1" max="9"></dz-stepper>
```

<details><summary>The same in React</summary>

```jsx
import { DzStepper } from 'dezuno-design-system/react';

export const Example = () => (
  <DzStepper label="Quantity" name="count" value={2} min={1} max={9}></DzStepper>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `label` | text |  | The words above the field |
| `help` | text |  | One line under the field |
| `error` | text |  | Shows the field as wrong, with this sentence |
| `name` | text |  | The name the form sends |
| `required` | on / off | off | The form waits until it is filled |
| `disabled` | on / off | off | Switched off |
| `value` | number | `0` | The number |
| `min` | number | `0` | The smallest |
| `max` | number | `99` | The largest |
| `step` | number | `1` | How much one press adds |

| Event | When |
| --- | --- |
| `input` | At every change, while people still type or drag |
| `change` | When the new value is settled |

### rating

Stars, to give or to read.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/rating-dark.webp"><img src="assets/parts/rating-light.webp" alt="" width="242"></picture>

```html
<dz-rating label="How was it?" name="score" value="4"></dz-rating>
```

<details><summary>The same in React</summary>

```jsx
import { DzRating } from 'dezuno-design-system/react';

export const Example = () => (
  <DzRating label="How was it?" name="score" value={4}></DzRating>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `label` | text |  | The words above the field |
| `help` | text |  | One line under the field |
| `error` | text |  | Shows the field as wrong, with this sentence |
| `name` | text |  | The name the form sends |
| `required` | on / off | off | The form waits until it is filled |
| `disabled` | on / off | off | Switched off |
| `value` | number | `0` | How many stars. With readonly also 4.6 |
| `max` | number | `5` | Out of how many |
| `readonly` | on / off | off | Only shows the score |

| Event | When |
| --- | --- |
| `input` | At every change, while people still type or drag |
| `change` | When the new value is settled |

### textarea

Several lines. It grows with the text.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/textarea-dark.webp"><img src="assets/parts/textarea-light.webp" alt="" width="434"></picture>

```html
<dz-textarea label="A note for the courier" name="note" placeholder="Second floor, blue door"></dz-textarea>
```

<details><summary>The same in React</summary>

```jsx
import { DzTextarea } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTextarea label="A note for the courier" name="note" placeholder="Second floor, blue door"></DzTextarea>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `label` | text |  | The words above the field |
| `help` | text |  | One line under the field |
| `error` | text |  | Shows the field as wrong, with this sentence |
| `name` | text |  | The name the form sends |
| `required` | on / off | off | The form waits until it is filled |
| `disabled` | on / off | off | Switched off |
| `value` | text |  | What is written |
| `placeholder` | text |  | An example in the empty field |
| `rows` | number | `3` | The height at the start, in lines |
| `maxlength` | number |  | The most letters |
| `readonly` | on / off | off | Can be read and copied, not changed |

| Event | When |
| --- | --- |
| `input` | At every change, while people still type or drag |
| `change` | When the new value is settled |

### file-drop

Files by dragging or choosing. Check them again on your server.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/file-drop-dark.webp"><img src="assets/parts/file-drop-light.webp" alt="" width="434"></picture>

```html
<dz-file-drop label="Files" name="files" accept=".pdf,image/*" limit="10" multiple help="PDF or pictures, up to 10 MB each"></dz-file-drop>
```

<details><summary>The same in React</summary>

```jsx
import { DzFileDrop } from 'dezuno-design-system/react';

export const Example = () => (
  <DzFileDrop label="Files" name="files" accept=".pdf,image/*" limit={10} multiple help="PDF or pictures, up to 10 MB each"></DzFileDrop>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `label` | text |  | The words above the field |
| `help` | text |  | One line under the field |
| `error` | text |  | Shows the field as wrong, with this sentence |
| `name` | text |  | The name the form sends |
| `required` | on / off | off | The form waits until it is filled |
| `disabled` | on / off | off | Switched off |
| `text` | text |  | The large line inside |
| `multiple` | on / off | off | More than one file |
| `accept` | text |  | The kinds that fit, as in HTML |
| `limit` | number | `0` | The largest file in MB. 0 takes any size |

| Event | When |
| --- | --- |
| `change` | Files were added or taken away |

## Showing things

### stat-card

One number of a dashboard, with its change and its way there.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/stat-card-dark.webp"><img src="assets/parts/stat-card-light.webp" alt="" width="434"></picture>

```html
<dz-stat-card heading="Sales this month" value="48200" was="41900" format="currency" currency="USD" text="since November" values="28,31,30,36,34,41,39,48"></dz-stat-card>
```

<details><summary>The same in React</summary>

```jsx
import { DzStatCard } from 'dezuno-design-system/react';

export const Example = () => (
  <DzStatCard heading="Sales this month" value={48200} was={41900} format="currency" currency="USD" text="since November" values="28,31,30,36,34,41,39,48"></DzStatCard>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `heading` | text |  | What is counted |
| `value` | number | `0` | The number now |
| `was` | number | `0` | The number before. The percent is worked out |
| `format` | `number` `compact` `percent` `currency` | `number` | How it is written |
| `currency` | text | `EGP` | Three letters, such as EGP or SAR |
| `good` | `up` `down` | `up` | What is good news. "down" for complaints |
| `text` | text |  | Beside the change |
| `values` | text |  | The line, with commas: 4,6,5,9 |

| Slot | What goes there |
| --- | --- |
| `icon` | An icon beside the heading |

### card

Keeps what belongs together in one place.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/card-dark.webp"><img src="assets/parts/card-light.webp" alt="" width="434"></picture>

```html
<dz-card look="outline">
  <h3 slot="title">Handmade cup</h3>
  <p slot="subtitle">$24</p>
  <p>Thrown and glazed in Fustat.</p>
  <dz-button slot="footer" variant="accent" size="medium">Add to cart</dz-button>
</dz-card>
```

<details><summary>The same in React</summary>

```jsx
import { DzButton, DzCard } from 'dezuno-design-system/react';

export const Example = () => (
  <DzCard look="outline">
    <h3 slot="title">Handmade cup</h3>
    <p slot="subtitle">$24</p>
    <p>Thrown and glazed in Fustat.</p>
    <DzButton slot="footer" variant="accent" size="medium">Add to cart</DzButton>
  </DzCard>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `look` | `plain` `soft` `outline` | `plain` | No ground, a soft ground, or a line |

| Slot | What goes there |
| --- | --- |
| `media` | A picture over the whole width |
| `title` | The heading |
| `subtitle` | A quiet line under it |
| `footer` | The buttons |

### timeline

What happened, what is going on and what comes next.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/timeline-dark.webp"><img src="assets/parts/timeline-light.webp" alt="" width="434"></picture>

```html
<dz-timeline>
  <dz-timeline-item heading="Order placed" time="9:10"></dz-timeline-item>
  <dz-timeline-item heading="On its way" time="Now" text="Arrives by 6 PM" status="current"></dz-timeline-item>
  <dz-timeline-item heading="Delivered" status="next"></dz-timeline-item>
</dz-timeline>
```

<details><summary>The same in React</summary>

```jsx
import { DzTimeline, DzTimelineItem } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTimeline>
    <DzTimelineItem heading="Order placed" time="9:10"></DzTimelineItem>
    <DzTimelineItem heading="On its way" time="Now" text="Arrives by 6 PM" status="current"></DzTimelineItem>
    <DzTimelineItem heading="Delivered" status="next"></DzTimelineItem>
  </DzTimeline>
);
```

</details>

**`<dz-timeline-item>`**

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `heading` | text |  | What it is |
| `text` | text |  | More about it |
| `time` | text |  | When, in your words |
| `status` | `done` `current` `next` `problem` | `done` | How far it is |

| Slot | What goes there |
| --- | --- |
| `icon` | Your own sign in place of ours |

### empty-state

A place that has nothing in it yet, and what to do about it.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/empty-state-dark.webp"><img src="assets/parts/empty-state-light.webp" alt="" width="530"></picture>

```html
<dz-empty-state picture="inbox" heading="No orders yet" text="The first one shows up here.">
  <dz-button slot="actions" variant="accent" size="medium">Add a product</dz-button>
</dz-empty-state>
```

<details><summary>The same in React</summary>

```jsx
import { DzButton, DzEmptyState } from 'dezuno-design-system/react';

export const Example = () => (
  <DzEmptyState picture="inbox" heading="No orders yet" text="The first one shows up here.">
    <DzButton slot="actions" variant="accent" size="medium">Add a product</DzButton>
  </DzEmptyState>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `picture` | `search` `inbox` `cart` `done` `none` | `search` | The drawing. It wears your color |
| `heading` | text |  | What is missing |
| `text` | text |  | Why, or what comes next |

| Slot | What goes there |
| --- | --- |
| `actions` | One or two buttons |

### ring

A share of a whole. Its words go between the tags.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/ring-dark.webp"><img src="assets/parts/ring-light.webp" alt="" width="322"></picture>

```html
<dz-ring value="72" label="Goal of the month" size="large">72%</dz-ring>
```

<details><summary>The same in React</summary>

```jsx
import { DzRing } from 'dezuno-design-system/react';

export const Example = () => (
  <DzRing value={72} label="Goal of the month" size="large">72%</DzRing>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `value` | number | `0` | How much |
| `max` | number | `100` | Out of how much |
| `tone` | `brand` `success` `warning` `danger` `info` `quiet` | `brand` | What the color says |
| `size` | `small` `medium` `large` | `medium` | How large it is |
| `label` | text |  | Its name for screen readers |

### number

A number whose digits roll to the new value.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/number-dark.webp"><img src="assets/parts/number-light.webp" alt="" width="242"></picture>

```html
<dz-number value="128450" format="money" currency="USD"></dz-number>

<script type="module">
  setTimeout(() => {
    document.querySelector("dz-number").value = 131200;
  }, 1000);
</script>
```

<details><summary>The same in React</summary>

```jsx
import { DzNumber } from 'dezuno-design-system/react';

export const Example = () => (
  <DzNumber value={128450} format="money" currency="USD"></DzNumber>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `value` | number | `0` | The number. For percent, 12 is 12% |
| `format` | `number` `money` `percent` `short` | `number` | How it is written, by the language of the page |
| `currency` | text | `EGP` | Three letters, for money |

### avatar

A person: a picture, or the first letters of the name.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/avatar-dark.webp"><img src="assets/parts/avatar-light.webp" alt="" width="270"></picture>

```html
<dz-avatar name="Salma Adel" size="large" color="blue"></dz-avatar>
```

<details><summary>The same in React</summary>

```jsx
import { DzAvatar } from 'dezuno-design-system/react';

export const Example = () => (
  <DzAvatar name="Salma Adel" size="large" color="blue"></DzAvatar>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `name` | text |  | The whole name |
| `src` | text |  | The address of the picture. Without it the letters show |
| `size` | `small` `medium` `large` | `medium` | How large it is |
| `color` | `neutral` `blue` `teal` `green` `orange` `red` | `neutral` | The ground behind the letters |

### badge

A state in one word.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/badge-dark.webp"><img src="assets/parts/badge-light.webp" alt="" width="453"></picture>

```html
<dz-badge variant="success">Active</dz-badge>
```

<details><summary>The same in React</summary>

```jsx
import { DzBadge } from 'dezuno-design-system/react';

export const Example = () => (
  <DzBadge variant="success">Active</DzBadge>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `variant` | `neutral` `primary` `info` `success` `warning` `error` | `neutral` | What the color says |
| `look` | `light` `solid` | `light` | Quiet or strong |

### tag

A filter or a word that can be taken away.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/tag-dark.webp"><img src="assets/parts/tag-light.webp" alt="" width="345"></picture>

```html
<dz-tag removable>Cairo</dz-tag>

<script type="module">
  document.querySelector("dz-tag").addEventListener("remove", () => {
    console.log("It was taken away");
  });
</script>
```

<details><summary>The same in React</summary>

```jsx
import { DzTag } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTag removable>Cairo</DzTag>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `removable` | on / off | off | With a button that takes it away |

| Slot | What goes there |
| --- | --- |
| `start` | An icon before the words |

| Event | When |
| --- | --- |
| `remove` | Taken away. preventDefault() keeps it |

### skeleton

Holds the place while something loads.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/skeleton-dark.webp"><img src="assets/parts/skeleton-light.webp" alt="" width="434"></picture>

```html
<dz-skeleton shape="list"></dz-skeleton>
```

<details><summary>The same in React</summary>

```jsx
import { DzSkeleton } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSkeleton shape="list"></DzSkeleton>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `shape` | `text` `list` `card` | `text` | What is on its way |
| `lines` | number | `3` | How many lines, for text |

## Answers

### message

News that stays on the page until it is settled.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/message-dark.webp"><img src="assets/parts/message-light.webp" alt="" width="530"></picture>

```html
<dz-message variant="warning" heading="Your plan ends on Sunday" closable>
  Renew it to keep your files.
  <dz-button slot="actions" size="medium" variant="secondary" look="outline">Renew</dz-button>
</dz-message>
```

<details><summary>The same in React</summary>

```jsx
import { DzButton, DzMessage } from 'dezuno-design-system/react';

export const Example = () => (
  <DzMessage variant="warning" heading="Your plan ends on Sunday" closable>
    Renew it to keep your files.
    <DzButton slot="actions" size="medium" variant="secondary" look="outline">Renew</DzButton>
  </DzMessage>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `variant` | `info` `success` `warning` `error` `neutral` | `info` | What kind of news |
| `heading` | text |  | The news in a few words |
| `closable` | on / off | off | With a button that closes it |

| Slot | What goes there |
| --- | --- |
| `actions` | One or two buttons |

| Event | When |
| --- | --- |
| `close` | Closed. preventDefault() keeps it |

### toast

A short answer to what people just did. One call, no tag needed.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/toast-dark.webp"><img src="assets/parts/toast-light.webp" alt="" width="432"></picture>

```js
Dezuno.toast({
  heading: "Link copied",
  text: "Anyone on the team can open it.",
  variant: "success",
  action: { label: "Undo", run: () => console.log("Undo") },
});
```

<details><summary>The same in React</summary>

```js
import { toast } from 'dezuno-design-system/react';

toast({
  heading: "Link copied",
  text: "Anyone on the team can open it.",
  variant: "success",
  action: { label: "Undo", run: () => console.log("Undo") },
});
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `heading` | text |  | The answer in a few words |
| `text` | text |  | One more line |
| `variant` | `success` `info` `warning` `error` | `success` | What kind of answer |
| `action` | object |  | { label, run }: one word to press |
| `duration` | number | `5000` | Milliseconds, 8000 with an action. 0 keeps it |

### dialog

A question that has to be answered first.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/dialog-dark.webp"><img src="assets/parts/dialog-light.webp" alt="" width="520"></picture>

```html
<dz-dialog heading="Delete this project?">
  You can bring it back within 30 days.
  <dz-button slot="footer" variant="secondary">Keep it</dz-button>
  <dz-button slot="footer" variant="destructive">Delete</dz-button>
</dz-dialog>

<script type="module">
  const dialog = document.querySelector("dz-dialog");
  dialog.show();
  for (const button of dialog.querySelectorAll("dz-button")) {
    button.addEventListener("click", () => dialog.close());
  }
</script>
```

<details><summary>The same in React</summary>

```jsx
import { DzButton, DzDialog } from 'dezuno-design-system/react';

export const Example = () => (
  <DzDialog heading="Delete this project?">
    You can bring it back within 30 days.
    <DzButton slot="footer" variant="secondary">Keep it</DzButton>
    <DzButton slot="footer" variant="destructive">Delete</DzButton>
  </DzDialog>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `open` | on / off | off | Open or closed. Also show() and close() |
| `heading` | text |  | The question |
| `locked` | on / off | off | Only your buttons close it |

| Slot | What goes there |
| --- | --- |
| `footer` | The buttons |

| Event | When |
| --- | --- |
| `close` | It was closed |

### progress

How far something is that takes a while.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/progress-dark.webp"><img src="assets/parts/progress-light.webp" alt="" width="434"></picture>

```html
<dz-progress label="Uploading the photos" value="64"></dz-progress>
```

<details><summary>The same in React</summary>

```jsx
import { DzProgress } from 'dezuno-design-system/react';

export const Example = () => (
  <DzProgress label="Uploading the photos" value={64}></DzProgress>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `value` | number | `0` | From 0 to 100 |
| `label` | text |  | What is going on |
| `indeterminate` | on / off | off | Nobody knows how long it takes |

### tooltip

A few more words about one thing. Nothing people must read.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/tooltip-dark.webp"><img src="assets/parts/tooltip-light.webp" alt="" width="242"></picture>

```html
<dz-tooltip text="Opens in a new window">
  <dz-button variant="secondary">Point at me</dz-button>
</dz-tooltip>
```

<details><summary>The same in React</summary>

```jsx
import { DzButton, DzTooltip } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTooltip text="Opens in a new window">
    <DzButton variant="secondary">Point at me</DzButton>
  </DzTooltip>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `text` | text |  | The words |

### spinner

Something is going on.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/spinner-dark.webp"><img src="assets/parts/spinner-light.webp" alt="" width="242"></picture>

```html
<dz-spinner size="large" label="Fetching the orders"></dz-spinner>
```

<details><summary>The same in React</summary>

```jsx
import { DzSpinner } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSpinner size="large" label="Fetching the orders"></DzSpinner>
);
```

</details>

| Option | Kind | Starts as | What it does |
| --- | --- | --- | --- |
| `size` | `small` `medium` `large` | `medium` | How large it is |
| `label` | text |  | Its name for screen readers |
