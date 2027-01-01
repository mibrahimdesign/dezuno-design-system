<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/hero-en-still.webp">
  <img src="assets/guide/hero-en.webp" alt="The character of Dezuno waves hello beside the words: the essentials of your interface, in one place" width="100%">
</picture>
</p>

<div align="center">

# Dezuno Design System

35 components for HTML and React. Light and dark, English and Arabic.

[**Try it live**](https://mibrahimdesign.github.io/dezuno-design-system/) · [**العربية**](README.ar.md) · [Every component](COMPONENTS.md) · [Security](SECURITY.md) · [Your opinion](https://github.com/mibrahimdesign/dezuno-design-system/issues/new/choose)

</div>

Follow me. Five short steps, and your first page stands. This is the free version, made for you to try. [The full one](#the-full-version) has more.

## 1. Download it

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/download-en-still.webp">
  <img src="assets/guide/download-en.webp" alt="A finger presses Code, then Download ZIP. A folder comes out and gets the name dezuno" width="100%">
</picture>
</p>

Press the green **Code** button at the top of this page, then **Download ZIP**. Inside is a folder called `dist`. Copy it beside your page and name it `dezuno`.

<details><summary><b>I use React</b></summary>

```sh
npm install github:mibrahimdesign/dezuno-design-system
```

</details>

<details><summary><b>What is in the folder</b></summary>

```
my-page/
├─ index.html
└─ dezuno/
   ├─ dezuno.js      the components
   ├─ theme.css      colors, sizes, light and dark
   ├─ fonts.css      the font, for Latin and Arabic letters
   └─ fonts/
```

</details>

## 2. Write one tag

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/first-en-still.webp">
  <img src="assets/guide/first-en.webp" alt="The tag dz-button is written, and a real button appears below it" width="100%">
</picture>
</p>

Put this in `index.html` and open it with a double click. That is all.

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

A component is a tag that begins with `dz-`. Always close it: `<dz-input></dz-input>`.

<details><summary><b>The same in React</b></summary>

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

</details>

## 3. Turn on what you need

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/options-en-still.webp">
  <img src="assets/guide/options-en.webp" alt="Options are turned on one after the other: variant, size, loading. The button changes, and each word appears in its tag" width="100%">
</picture>
</p>

An option is a word on the tag. Write it to turn it on, take it away to turn it off.

```html
<dz-button>Save</dz-button>
<dz-button variant="accent">Save</dz-button>
<dz-button variant="accent" size="small">Save</dz-button>
<dz-button variant="accent" size="small" loading>Save</dz-button>
```

**Find every option** in [COMPONENTS.md](COMPONENTS.md), with a picture and code for each component.

<details><summary><b>The three kinds of options</b></summary>

| Kind | In HTML | In React |
| --- | --- | --- |
| **on / off** | Write its name to turn it on, leave it out to turn it off: `<dz-button loading>` | `<DzButton loading>` or `loading={busy}` |
| **choice** | One of a few words: `size="small"` | `size="small"` |
| **text, number** | `label="Budget"`, `value="60"` | `label="Budget"`, `value={60}` |

</details>

<details><summary><b>Change an option later, from code</b></summary>

It is a property of the same name:

```js
const button = document.querySelector('dz-button');
button.loading = true;
```

</details>

<details><summary><b>Hear what people do</b></summary>

Every component tells you with an event:

```js
document.querySelector('dz-input').addEventListener('input', (event) => {
  console.log(event.target.value);
});
```

</details>

<details><summary><b>Put an icon inside</b></summary>

With `slot`:

```html
<dz-button variant="secondary">
  <svg slot="start" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
  Add a product
</dz-button>
```

</details>

<details><summary><b>Try the options by hand</b></summary>

The page of this project has a window for each component: change what you like, and copy the code that comes out. To see it on your own computer, open a terminal in the folder you downloaded, run `npx serve docs`, and open the address it shows.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/options-dark.webp">
  <img src="assets/options-light.webp" alt="The window of dz-stat-card: the component, its code, and a control for every option" width="100%">
</picture>

</details>

## 4. Change one color

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/color-en-still.webp">
  <img src="assets/guide/color-en.webp" alt="The value of --dz-brand changes, and the button, the ring, the slider and the character change with it" width="100%">
</picture>
</p>

Write it once, in your own CSS after `theme.css`. Everything follows, in light and in dark, and stays readable.

```css
:root {
  --dz-brand: #0b7a5b;
}
```

<details><summary><b>See four colors</b></summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/colors-dark.webp">
  <img src="assets/colors-light.webp" alt="The same components in blue, green, orange and violet" width="100%">
</picture>

</details>

<details><summary><b>Change more than the color</b></summary>

Every color, corner and time is a CSS variable in [`theme.css`](src/theme.css). Use them in your own styles too: `var(--dz-color-bg-subtle)`. One part of one component can be changed from outside:

```css
dz-card::part(card) {
  border-radius: 0.5rem;
}
```

</details>

## 5. Arabic and dark

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/turn-en-still.webp">
  <img src="assets/guide/turn-en.webp" alt="A card turns from English to Arabic, then from light to dark. Each time one line of code changes" width="100%">
</picture>
</p>

The components turn around for Arabic, and speak it to screen readers:

```html
<html lang="ar" dir="rtl">
```

Dark follows the device by itself. To choose it:

```html
<html lang="en" data-theme="dark">
```

## The 35 components

| | |
| --- | --- |
| **Actions and ways** | [button](COMPONENTS.md#button) · [segmented](COMPONENTS.md#segmented) · [menu](COMPONENTS.md#menu) · [tabs](COMPONENTS.md#tabs) · [accordion](COMPONENTS.md#accordion) · [steps](COMPONENTS.md#steps) · [pagination](COMPONENTS.md#pagination) · [breadcrumb](COMPONENTS.md#breadcrumb) |
| **Forms** | [input](COMPONENTS.md#input) · [otp](COMPONENTS.md#otp) · [select](COMPONENTS.md#select) · [radio](COMPONENTS.md#radio) · [checkbox](COMPONENTS.md#checkbox) · [switch](COMPONENTS.md#switch) · [slider](COMPONENTS.md#slider) · [stepper](COMPONENTS.md#stepper) · [rating](COMPONENTS.md#rating) · [textarea](COMPONENTS.md#textarea) · [file-drop](COMPONENTS.md#file-drop) |
| **Showing things** | [stat-card](COMPONENTS.md#stat-card) · [card](COMPONENTS.md#card) · [timeline](COMPONENTS.md#timeline) · [empty-state](COMPONENTS.md#empty-state) · [ring](COMPONENTS.md#ring) · [number](COMPONENTS.md#number) · [avatar](COMPONENTS.md#avatar) · [badge](COMPONENTS.md#badge) · [tag](COMPONENTS.md#tag) · [skeleton](COMPONENTS.md#skeleton) |
| **Answers** | [message](COMPONENTS.md#message) · [toast](COMPONENTS.md#toast) · [dialog](COMPONENTS.md#dialog) · [progress](COMPONENTS.md#progress) · [tooltip](COMPONENTS.md#tooltip) · [spinner](COMPONENTS.md#spinner) |

## Good to know

<details><summary><b>A whole form, ready to copy</b></summary>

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

</details>

<details><summary><b>Browsers, keyboard and safety</b></summary>

- **Browsers:** Chrome and Edge 123, Firefox 129, Safari 18, and newer.
- **Keyboard and screen readers:** every component works with the keyboard alone, and has a name and a state for screen readers. A field without a visible label takes its name from `aria-label`.
- **Less motion:** people who ask their device for less motion get less.
- **Safe:** nothing is sent, stored or tracked, and everything works under a strict security policy. See [SECURITY.md](SECURITY.md).
- **React on a server:** this version runs in the browser. In an app that also draws on the server, load the components only in the browser.

</details>

<details><summary><b>If something does not show</b></summary>

- **The tags show only as plain text:** `dezuno.js` was not found. Check that the folder beside your page is called `dezuno`.
- **There are no colors:** `theme.css` is missing, or stands after your own CSS.
- **A component swallows what comes after it:** it was not closed. Write `<dz-input></dz-input>`, not `<dz-input />`.
- **React does not react:** a number needs braces: `value={60}`, not `value="60"`.

</details>

<details><summary><b>Change the components themselves</b></summary>

```sh
git clone https://github.com/mibrahimdesign/dezuno-design-system.git
cd dezuno-design-system
npm ci --ignore-scripts
npm run dev
```

`npm run dev` shows the page while you work. `npm run demo` makes `dist` and `docs` again, `npm run guide` the lists of options, `npm run security` looks for weak places, and `npm test` uses every component with a real mouse and keyboard (`npx playwright install chromium` once before it).

</details>

## The full version

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/end-en-still.webp">
  <img src="assets/guide/end-en.webp" alt="The character winks and waves beside the words: now it is your turn" width="100%">
</picture>
</p>

The full Dezuno has the same names and the same color setup, so what you build here moves up with you. It adds tables, charts, calendars, chat, ready pages, Next.js, Angular and a Figma file. It is available on request.

[**Ask for the full version on LinkedIn**](https://www.linkedin.com/in/mohamedibrahimdesigner) · [**Tell us what you think**](https://github.com/mibrahimdesign/dezuno-design-system/issues/new/choose)

## License

[MIT](LICENSE). Use it in your own work and in paid work. The font, the photo and Lit have their own free licenses, in [NOTICE.md](NOTICE.md).

Designed and built by [**Mohamed Ibrahim**](https://www.linkedin.com/in/mohamedibrahimdesigner).
