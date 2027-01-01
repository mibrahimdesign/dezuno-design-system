<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.webp">
  <img src="assets/hero-light.webp" alt="The Dezuno Design System: a code that is checked, a number of a dashboard and a ring, in one look" width="100%">
</picture>

# Dezuno Design System

**The essentials of your interface, in one place.**

35 components for HTML and React. Light and dark. English and Arabic. One color that changes everything.

[**العربية**](README.ar.md) · [Every component and its options](COMPONENTS.md) · [Security](SECURITY.md) · [Your opinion](https://github.com/mibrahimdesign/dezuno-design-system/issues/new/choose)

</div>

This is the free version, made for you to try. It is not the full Dezuno. [What the full one adds](#the-full-version) is at the end.

## Contents

1. [Download it](#1-download-it)
2. [Use it in an HTML page](#2-use-it-in-an-html-page)
3. [Use it in React](#3-use-it-in-react)
4. [Turn on the options](#4-turn-on-the-options)
5. [Make it yours: color, dark, Arabic](#5-make-it-yours)
6. [A whole form, step by step](#6-a-whole-form)
7. [The 35 components](#7-the-35-components)
8. [Good to know](#8-good-to-know)

## 1. Download it

**For an HTML page**

1. Press the green **Code** button at the top of this page, then **Download ZIP**.
2. Open the ZIP. Inside it is a folder called `dist`.
3. Copy `dist` into your own project and name it `dezuno`.

```
my-page/
├─ index.html
└─ dezuno/
   ├─ dezuno.js      the components
   ├─ theme.css      colors, sizes, light and dark
   ├─ fonts.css      the font, for Latin and Arabic letters
   └─ fonts/
```

**For React**

```sh
npm install github:mibrahimdesign/dezuno-design-system
```

## 2. Use it in an HTML page

Put this in `index.html` and open it with a double click. There is nothing to build and nothing to start.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My page</title>
    <link rel="stylesheet" href="dezuno/theme.css" />
    <link rel="stylesheet" href="dezuno/fonts.css" />
    <script src="dezuno/dezuno.js" defer></script>
  </head>
  <body>
    <dz-input label="Email" type="email" placeholder="salma@example.com"></dz-input>
    <dz-button variant="accent">Save changes</dz-button>
  </body>
</html>
```

A component is a tag that begins with `dz-`. Write it as you write any other tag, and always close it: `<dz-input></dz-input>`.

## 3. Use it in React

Load the styles once, in the first file of your app:

```jsx
import 'dezuno-design-system/theme.css';
import 'dezuno-design-system/fonts.css';
```

Then use the components anywhere:

```jsx
import { useState } from 'react';
import { DzButton, DzInput } from 'dezuno-design-system/react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  return (
    <>
      <DzInput label="Email" type="email" value={email} onInput={(event) => setEmail(event.target.value)} />
      <DzButton variant="accent" disabled={!email} onClick={() => console.log(email)}>
        Sign up
      </DzButton>
    </>
  );
}
```

The names change a little: `dz-stat-card` is `DzStatCard`, and the event `change` is `onChange`. Everything has types.

## 4. Turn on the options

An option is written on the tag. There are three kinds.

| Kind | In HTML | In React |
| --- | --- | --- |
| **on / off** | Write its name to turn it on, leave it out to turn it off: `<dz-button loading>` | `<DzButton loading>` or `loading={busy}` |
| **choice** | One of a few words: `size="small"` | `size="small"` |
| **text, number** | `label="Budget"`, `value="60"` | `label="Budget"`, `value={60}` |

One button, more and more options:

```html
<dz-button>Save</dz-button>
<dz-button variant="accent">Save</dz-button>
<dz-button variant="accent" size="small">Save</dz-button>
<dz-button variant="accent" size="small" loading>Save</dz-button>
```

**Change an option later**, from your own code. It is a property of the same name:

```js
const button = document.querySelector('dz-button');
button.loading = true;
```

**Hear what people do.** Every component tells you with an event:

```js
document.querySelector('dz-input').addEventListener('input', (event) => {
  console.log(event.target.value);
});
```

**Put something of your own inside**, such as an icon, with `slot`:

```html
<dz-button variant="secondary">
  <svg slot="start" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
  Add a product
</dz-button>
```

**See every option.** [COMPONENTS.md](COMPONENTS.md) has all of them, each with its code. On the page of this project you can also turn them on by hand: press the name of a component, change what you like, and copy the code that comes out.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/options-dark.webp">
  <img src="assets/options-light.webp" alt="The window of dz-stat-card: the component, its code, and a control for every option" width="100%">
</picture>

To see that page on your own computer, open a terminal in the folder you downloaded, run `npx serve docs`, and open the address it shows.

## 5. Make it yours

**One color.** Write it once, in your own CSS after `theme.css`. Fills, words, soft grounds and focus rings are worked out from it, in light and in dark, and stay readable.

```css
:root {
  --dz-brand: #0b7a5b;
}
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/colors-dark.webp">
  <img src="assets/colors-light.webp" alt="The same components in blue, green, orange and violet" width="100%">
</picture>

**Light and dark.** By itself, the page follows the device. To choose:

```html
<html lang="en" data-theme="dark">
```

**Arabic.** Set the language and the direction. The components turn around, and speak Arabic to screen readers.

```html
<html lang="ar" dir="rtl">
```

**Anything else.** Every color, corner and time is a CSS variable in [`theme.css`](src/theme.css). Use them in your own styles too: `var(--dz-color-bg-subtle)`. One part of one component can be changed from outside:

```css
dz-card::part(card) {
  border-radius: 0.5rem;
}
```

## 6. A whole form

The components are real form fields. They go with the form, wait for what is required, and say what is missing.

```html
<form id="order">
  <dz-input label="Full name" name="name" required></dz-input>
  <dz-select label="City" name="city" placeholder="Choose a city" required>
    <dz-option value="cairo">Cairo</dz-option>
    <dz-option value="riyadh">Riyadh</dz-option>
  </dz-select>
  <dz-stepper label="Quantity" name="count" value="1" min="1" max="9"></dz-stepper>
  <dz-button type="submit" variant="accent">Order</dz-button>
</form>

<script type="module">
  const form = document.querySelector('#order');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    console.log(Object.fromEntries(new FormData(form)));
    Dezuno.toast({ heading: 'Order received', text: 'We will write to you soon.' });
  });
</script>
```

## 7. The 35 components

![People use the page: menus, a code, a slider, another color, light and Arabic](assets/demo.gif)

| | |
| --- | --- |
| **Actions and ways** | [button](COMPONENTS.md#button) · [segmented](COMPONENTS.md#segmented) · [menu](COMPONENTS.md#menu) · [tabs](COMPONENTS.md#tabs) · [accordion](COMPONENTS.md#accordion) · [steps](COMPONENTS.md#steps) · [pagination](COMPONENTS.md#pagination) · [breadcrumb](COMPONENTS.md#breadcrumb) |
| **Forms** | [input](COMPONENTS.md#input) · [otp](COMPONENTS.md#otp) · [select](COMPONENTS.md#select) · [radio](COMPONENTS.md#radio) · [checkbox](COMPONENTS.md#checkbox) · [switch](COMPONENTS.md#switch) · [slider](COMPONENTS.md#slider) · [stepper](COMPONENTS.md#stepper) · [rating](COMPONENTS.md#rating) · [textarea](COMPONENTS.md#textarea) · [file-drop](COMPONENTS.md#file-drop) |
| **Showing things** | [stat-card](COMPONENTS.md#stat-card) · [card](COMPONENTS.md#card) · [timeline](COMPONENTS.md#timeline) · [empty-state](COMPONENTS.md#empty-state) · [ring](COMPONENTS.md#ring) · [number](COMPONENTS.md#number) · [avatar](COMPONENTS.md#avatar) · [badge](COMPONENTS.md#badge) · [tag](COMPONENTS.md#tag) · [skeleton](COMPONENTS.md#skeleton) |
| **Answers** | [message](COMPONENTS.md#message) · [toast](COMPONENTS.md#toast) · [dialog](COMPONENTS.md#dialog) · [progress](COMPONENTS.md#progress) · [tooltip](COMPONENTS.md#tooltip) · [spinner](COMPONENTS.md#spinner) |

## 8. Good to know

- **Browsers:** Chrome and Edge 123, Firefox 129, Safari 18, and newer.
- **Keyboard and screen readers:** every component works with the keyboard alone, and has a name and a state for screen readers. A field without a visible label takes its name from `aria-label`.
- **Less motion:** people who ask their device for less motion get less.
- **Safe:** nothing is sent, stored or tracked, and everything works under a strict security policy. See [SECURITY.md](SECURITY.md).
- **React on a server:** this version runs in the browser. In an app that also draws on the server, load the components only in the browser.

<details><summary>If something does not show</summary>

- **The tags show only as plain text:** `dezuno.js` was not found. Check that the folder beside your page is called `dezuno`.
- **There are no colors:** `theme.css` is missing, or stands after your own CSS.
- **A component swallows what comes after it:** it was not closed. Write `<dz-input></dz-input>`, not `<dz-input />`.
- **React does not react:** a number needs braces: `value={60}`, not `value="60"`.

</details>

<details><summary>Change the components themselves</summary>

```sh
git clone https://github.com/mibrahimdesign/dezuno-design-system.git
cd dezuno-design-system
npm ci --ignore-scripts
npm run dev
```

`npm run dev` shows the page while you work. `npm run demo` makes `dist` and `docs` again, `npm run guide` the lists of options, `npm run security` looks for weak places, and `npm test` uses every component with a real mouse and keyboard (`npx playwright install chromium` once before it).

</details>

## The full version

The full Dezuno has the same names and the same color setup, so what you build here moves up with you. It adds tables, charts, calendars, chat, ready pages, Next.js, Angular and a Figma file. It is available on request.

[**Ask for the full version on LinkedIn**](https://www.linkedin.com/in/mohamedibrahimdesigner) · [**Tell us what you think**](https://github.com/mibrahimdesign/dezuno-design-system/issues/new/choose)

## License

[MIT](LICENSE). Use it in your own work and in paid work. The font, the photo and Lit have their own free licenses, in [NOTICE.md](NOTICE.md).

Designed and built by [**Mohamed Ibrahim**](https://www.linkedin.com/in/mohamedibrahimdesigner).
