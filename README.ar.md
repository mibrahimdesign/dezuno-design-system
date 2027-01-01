<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-ar-dark.webp">
  <img src="assets/hero-ar-light.webp" alt="Dezuno Design System: رمز يجري التحقق منه، ورقم من لوحة متابعة، وحلقة، بشكل واحد" width="100%">
</picture>

# Dezuno Design System

**كل أساسيات واجهتك في مكان واحد.**

35 مكوّنًا لـ HTML و React. فاتح وداكن. عربي وإنجليزي. ولون واحد يغيّر كل شيء.

[**English**](README.md) · [كل المكوّنات وخياراتها](COMPONENTS.ar.md) · [الأمان](SECURITY.md) · [رأيك](https://github.com/mibrahimdesign/dezuno-design-system/issues/new/choose)

</div>

<div dir="rtl">

هذه هي النسخة المجانية، وقد صُنعت لتجرّبها. وهي ليست Dezuno الكامل، وستجد [ما تضيفه النسخة الكاملة](#النسخة-الكاملة) في آخر الصفحة.

![استخدام الصفحة: قوائم ورمز تحقق وشريط قيمة ولون آخر والوضع الفاتح والعربية](assets/demo.gif)

## المحتويات

1. [التحميل](#1-التحميل)
2. [الاستخدام في صفحة HTML](#2-الاستخدام-في-صفحة-html)
3. [الاستخدام في React](#3-الاستخدام-في-react)
4. [تشغيل الخيارات](#4-تشغيل-الخيارات)
5. [اجعله يشبهك: اللون والوضع الداكن والعربية](#5-اجعله-يشبهك)
6. [نموذج كامل](#6-نموذج-كامل)
7. [المكوّنات الخمسة والثلاثون](#7-المكوّنات-الخمسة-والثلاثون)
8. [معلومات مفيدة](#8-معلومات-مفيدة)

## 1. التحميل

**لصفحة HTML**

1. اضغط الزر الأخضر **Code** أعلى هذه الصفحة، ثم **Download ZIP**.
2. افتح الملف المضغوط، وستجد داخله مجلدًا اسمه `dist`.
3. انسخ `dist` إلى مشروعك وغيّر اسمه إلى `dezuno`.

</div>

```
my-page/
├─ index.html
└─ dezuno/
   ├─ dezuno.js
   ├─ theme.css
   ├─ fonts.css
   └─ fonts/
```

<div dir="rtl">

يحتوي `dezuno.js` على المكوّنات، و `theme.css` على الألوان والمقاسات والوضعين الفاتح والداكن، و `fonts.css` على الخط للعربية والإنجليزية.

**لـ React**

</div>

```sh
npm install github:mibrahimdesign/dezuno-design-system
```

<div dir="rtl">

## 2. الاستخدام في صفحة HTML

ضع هذا الكود في `index.html` وافتح الملف بضغطتين. لا يوجد ما تبنيه أو تشغّله.

</div>

```html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>صفحتي</title>
    <link rel="stylesheet" href="dezuno/theme.css" />
    <link rel="stylesheet" href="dezuno/fonts.css" />
    <script src="dezuno/dezuno.js" defer></script>
  </head>
  <body>
    <dz-input label="البريد الإلكتروني" type="email" placeholder="salma@example.com"></dz-input>
    <dz-button variant="accent">حفظ التغييرات</dz-button>
  </body>
</html>
```

<div dir="rtl">

المكوّن وسم يبدأ بـ `dz-`. اكتبه كما تكتب أي وسم آخر، وأغلقه دائمًا: `<dz-input></dz-input>`.

## 3. الاستخدام في React

أضف ملفات الشكل مرة واحدة في أول ملف من تطبيقك:

</div>

```jsx
import 'dezuno-design-system/theme.css';
import 'dezuno-design-system/fonts.css';
```

<div dir="rtl">

ثم استخدم المكوّنات في أي مكان:

</div>

```jsx
import { useState } from 'react';
import { DzButton, DzInput } from 'dezuno-design-system/react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  return (
    <>
      <DzInput label="البريد الإلكتروني" type="email" value={email} onInput={(event) => setEmail(event.target.value)} />
      <DzButton variant="accent" disabled={!email} onClick={() => console.log(email)}>
        اشترك
      </DzButton>
    </>
  );
}
```

<div dir="rtl">

تتغير الأسماء قليلًا: `dz-stat-card` يصبح `DzStatCard`، والحدث `change` يصبح `onChange`. ولكل شيء أنواع TypeScript جاهزة.

## 4. تشغيل الخيارات

يُكتب الخيار داخل الوسم، وهو واحد من ثلاثة أنواع:

| النوع | في HTML | في React |
| --- | --- | --- |
| **تشغيل / إيقاف** | اكتب اسمه لتشغيله واحذفه لإيقافه: `<dz-button loading>` | `<DzButton loading>` أو `loading={busy}` |
| **اختيار** | كلمة من عدة كلمات: `size="small"` | `size="small"` |
| **نص أو رقم** | `label="الميزانية"` و `value="60"` | `label="الميزانية"` و `value={60}` |

زر واحد، ونضيف إليه خيارًا بعد خيار:

</div>

```html
<dz-button>حفظ</dz-button>
<dz-button variant="accent">حفظ</dz-button>
<dz-button variant="accent" size="small">حفظ</dz-button>
<dz-button variant="accent" size="small" loading>حفظ</dz-button>
```

<div dir="rtl">

**لتغيير خيار لاحقًا** من الكود، استخدم الاسم نفسه:

</div>

```js
const button = document.querySelector('dz-button');
button.loading = true;
```

<div dir="rtl">

**لمعرفة ما فعله المستخدم**، استمع إلى الحدث:

</div>

```js
document.querySelector('dz-input').addEventListener('input', (event) => {
  console.log(event.target.value);
});
```

<div dir="rtl">

**لوضع شيء من عندك داخل المكوّن**، مثل أيقونة، استخدم `slot`:

</div>

```html
<dz-button variant="secondary">
  <svg slot="start" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
  أضف منتجًا
</dz-button>
```

<div dir="rtl">

**لرؤية كل الخيارات**، تجدها جميعًا في [COMPONENTS.ar.md](COMPONENTS.ar.md) مع الكود. ويمكنك أيضًا في صفحة المشروع تشغيلها بنفسك: اضغط على اسم أي مكوّن، وغيّر ما تريد، ثم انسخ الكود الناتج.

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/options-ar-dark.webp">
  <img src="assets/options-ar-light.webp" alt="نافذة dz-stat-card: المكوّن والكود وأداة تحكم لكل خيار" width="100%">
</picture>

<div dir="rtl">

لفتح تلك الصفحة على جهازك، افتح Terminal في المجلد الذي حمّلته، واكتب `npx serve docs`، ثم افتح العنوان الذي يظهر.

## 5. اجعله يشبهك

**لون واحد.** اكتبه مرة واحدة في ملف CSS الخاص بك بعد `theme.css`. تُحسب منه التعبئة والنصوص والخلفيات الهادئة وحلقات التركيز، في الفاتح والداكن، وتبقى مقروءة.

</div>

```css
:root {
  --dz-brand: #0b7a5b;
}
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/colors-dark.webp">
  <img src="assets/colors-light.webp" alt="المكوّنات نفسها بالأزرق والأخضر والبرتقالي والبنفسجي" width="100%">
</picture>

<div dir="rtl">

**الفاتح والداكن.** تتبع الصفحة إعداد الجهاز من نفسها. ولتختار أنت:

</div>

```html
<html lang="ar" dir="rtl" data-theme="dark">
```

<div dir="rtl">

**العربية.** اكتب `lang="ar"` و `dir="rtl"` كما في السطر السابق، فينقلب اتجاه المكوّنات وتتحدث العربية مع قارئات الشاشة.

**كل ما عدا ذلك.** كل لون وزاوية ومدة حركة متغيّر CSS في [`theme.css`](src/theme.css)، ويمكنك استخدامه في تصميمك أيضًا: `var(--dz-color-bg-subtle)`. ويمكن تغيير جزء واحد من مكوّن واحد من الخارج:

</div>

```css
dz-card::part(card) {
  border-radius: 0.5rem;
}
```

<div dir="rtl">

## 6. نموذج كامل

المكوّنات حقول حقيقية في النموذج: تُرسل معه، ولا يُرسل قبل ملء المطلوب، وتوضح ما ينقص.

</div>

```html
<form id="order">
  <dz-input label="الاسم الكامل" name="name" required></dz-input>
  <dz-select label="المدينة" name="city" placeholder="اختر مدينة" required>
    <dz-option value="cairo">القاهرة</dz-option>
    <dz-option value="riyadh">الرياض</dz-option>
  </dz-select>
  <dz-stepper label="الكمية" name="count" value="1" min="1" max="9"></dz-stepper>
  <dz-button type="submit" variant="accent">اطلب</dz-button>
</form>

<script type="module">
  const form = document.querySelector('#order');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    console.log(Object.fromEntries(new FormData(form)));
    Dezuno.toast({ heading: 'وصل طلبك', text: 'سنراسلك قريبًا.' });
  });
</script>
```

<div dir="rtl">

## 7. المكوّنات الخمسة والثلاثون

| | |
| --- | --- |
| **الأفعال والتنقل** | [button](COMPONENTS.ar.md#button) · [segmented](COMPONENTS.ar.md#segmented) · [menu](COMPONENTS.ar.md#menu) · [tabs](COMPONENTS.ar.md#tabs) · [accordion](COMPONENTS.ar.md#accordion) · [steps](COMPONENTS.ar.md#steps) · [pagination](COMPONENTS.ar.md#pagination) · [breadcrumb](COMPONENTS.ar.md#breadcrumb) |
| **النماذج** | [input](COMPONENTS.ar.md#input) · [otp](COMPONENTS.ar.md#otp) · [select](COMPONENTS.ar.md#select) · [radio](COMPONENTS.ar.md#radio) · [checkbox](COMPONENTS.ar.md#checkbox) · [switch](COMPONENTS.ar.md#switch) · [slider](COMPONENTS.ar.md#slider) · [stepper](COMPONENTS.ar.md#stepper) · [rating](COMPONENTS.ar.md#rating) · [textarea](COMPONENTS.ar.md#textarea) · [file-drop](COMPONENTS.ar.md#file-drop) |
| **عرض البيانات** | [stat-card](COMPONENTS.ar.md#stat-card) · [card](COMPONENTS.ar.md#card) · [timeline](COMPONENTS.ar.md#timeline) · [empty-state](COMPONENTS.ar.md#empty-state) · [ring](COMPONENTS.ar.md#ring) · [number](COMPONENTS.ar.md#number) · [avatar](COMPONENTS.ar.md#avatar) · [badge](COMPONENTS.ar.md#badge) · [tag](COMPONENTS.ar.md#tag) · [skeleton](COMPONENTS.ar.md#skeleton) |
| **الاستجابة** | [message](COMPONENTS.ar.md#message) · [toast](COMPONENTS.ar.md#toast) · [dialog](COMPONENTS.ar.md#dialog) · [progress](COMPONENTS.ar.md#progress) · [tooltip](COMPONENTS.ar.md#tooltip) · [spinner](COMPONENTS.ar.md#spinner) |

## 8. معلومات مفيدة

- **المتصفحات:** Chrome و Edge 123، و Firefox 129، و Safari 18، وما بعدها.
- **لوحة المفاتيح وقارئات الشاشة:** كل مكوّن يعمل بلوحة المفاتيح وحدها، وله اسم وحالة تقرؤهما قارئات الشاشة.
- **حركة أقل:** من يطلب من جهازه حركة أقل يحصل عليها.
- **الأمان:** لا يُرسل شيء ولا يُحفظ ولا يُتتبع، ويعمل كل شيء مع سياسة أمان صارمة. التفاصيل في [SECURITY.md](SECURITY.md).
- **React على الخادم:** تعمل هذه النسخة في المتصفح. إذا كان تطبيقك يرسم الصفحات على الخادم أيضًا، فحمّل المكوّنات في المتصفح فقط.

**إذا لم يظهر شيء**

- **الوسوم تظهر نصًا عاديًا:** لم يُعثر على `dezuno.js`. تأكد من أن المجلد بجانب صفحتك اسمه `dezuno`.
- **لا توجد ألوان:** ملف `theme.css` غير موجود، أو يأتي بعد ملف CSS الخاص بك.
- **مكوّن يبتلع ما بعده:** لم يُغلق. اكتب `<dz-input></dz-input>` وليس `<dz-input />`.
- **رقم لا يعمل في React:** ضعه بين قوسين: `value={60}` وليس `value="60"`.

## النسخة الكاملة

تستخدم نسخة Dezuno الكاملة الأسماء نفسها وإعداد اللون نفسه، فينتقل معك كل ما تبنيه هنا. وتضيف الجداول والرسوم البيانية والتقويم والمحادثة وصفحات جاهزة، مع Next.js و Angular وملف Figma. وهي متاحة عند الطلب.

[**اطلب النسخة الكاملة على LinkedIn**](https://www.linkedin.com/in/mohamedibrahimdesigner) · [**شاركنا رأيك**](https://github.com/mibrahimdesign/dezuno-design-system/issues/new/choose)

## الرخصة

[MIT](LICENSE). استخدمه في أعمالك الخاصة والمدفوعة. وللخط والصورة و Lit رخص حرة خاصة بها في [NOTICE.md](NOTICE.md).

تصميم وتطوير [**محمد إبراهيم**](https://www.linkedin.com/in/mohamedibrahimdesigner).

</div>
