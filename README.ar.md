<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/hero-ar-still.webp">
  <img src="assets/guide/hero-ar.webp" alt="شخصية Dezuno تلوّح بيدها بجانب عبارة: كل أساسيات واجهتك في مكان واحد" width="100%">
</picture>
</p>

<div align="center">

# Dezuno Design System

35 مكوّنًا لـ HTML و React. فاتح وداكن، وعربي وإنجليزي.

[**جرّبه الآن**](https://mibrahimdesign.github.io/dezuno-design-system/) · [كل المكوّنات](COMPONENTS.ar.md) · [الأمان](SECURITY.md) · [رأيك](https://github.com/mibrahimdesign/dezuno-design-system/issues/new/choose) · [**English**](README.md)

</div>

<div dir="rtl">

اتبعني في خمس خطوات قصيرة، وستكون صفحتك الأولى جاهزة. هذه هي النسخة المجانية وقد صُنعت لتجرّبها، وفي [النسخة الكاملة](#النسخة-الكاملة) المزيد.

## 1. حمّله

</div>

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/download-ar-still.webp">
  <img src="assets/guide/download-ar.webp" alt="إصبع يضغط Code ثم Download ZIP، فيخرج مجلد ويصبح اسمه dezuno" width="100%">
</picture>
</p>

<div dir="rtl">

اضغط الزر الأخضر **Code** أعلى هذه الصفحة، ثم **Download ZIP**. ستجد داخل الملف مجلدًا اسمه <code dir="ltr">dist</code>. انسخه بجانب صفحتك وغيّر اسمه إلى <code dir="ltr">dezuno</code>.

</div>

<details><summary dir="rtl"><b>أستخدم React</b></summary>

```sh
npm install github:mibrahimdesign/dezuno-design-system
```

</details>

<details><summary dir="rtl"><b>ما الذي في المجلد؟</b></summary>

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

يحتوي <code dir="ltr">dezuno.js</code> على المكوّنات، و <code dir="ltr">theme.css</code> على الألوان والمقاسات والوضعين الفاتح والداكن، و <code dir="ltr">fonts.css</code> على الخط للعربية والإنجليزية.

</div>

</details>

<div dir="rtl">

## 2. اكتب وسمًا واحدًا

</div>

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/first-ar-still.webp">
  <img src="assets/guide/first-ar.webp" alt="يُكتب الوسم dz-button فيظهر زر حقيقي أسفله" width="100%">
</picture>
</p>

<div dir="rtl">

ضع هذا الكود في <code dir="ltr">index.html</code> وافتح الملف بضغطتين. هذا كل شيء.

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

كل مكوّن وسم يبدأ بـ <code dir="ltr">dz-</code>. أغلقه دائمًا: <code dir="ltr">&lt;dz-input&gt;&lt;/dz-input&gt;</code>.

</div>

<details><summary dir="rtl"><b>الشيء نفسه في React</b></summary>

<div dir="rtl">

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

تتغير الأسماء قليلًا: <code dir="ltr">dz-stat-card</code> يصبح <code dir="ltr">DzStatCard</code>، والحدث <code dir="ltr">change</code> يصبح <code dir="ltr">onChange</code>. ولكل شيء أنواع TypeScript جاهزة.

</div>

</details>

<div dir="rtl">

## 3. شغّل ما تحتاجه

</div>

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/options-ar-still.webp">
  <img src="assets/guide/options-ar.webp" alt="تُشغَّل الخيارات واحدًا بعد الآخر: variant ثم size ثم loading، فيتغير الزر وتظهر كل كلمة في الوسم" width="100%">
</picture>
</p>

<div dir="rtl">

الخيار كلمة داخل الوسم. اكتبها لتشغيله، واحذفها لإيقافه.

</div>

```html
<dz-button>حفظ</dz-button>
<dz-button variant="accent">حفظ</dz-button>
<dz-button variant="accent" size="small">حفظ</dz-button>
<dz-button variant="accent" size="small" loading>حفظ</dz-button>
```

<div dir="rtl">

**كل الخيارات** في [صفحة المكوّنات](COMPONENTS.ar.md)، مع صورة وكود لكل مكوّن.

</div>

<details><summary dir="rtl"><b>أنواع الخيارات الثلاثة</b></summary>

<div dir="rtl">

| النوع | في HTML | في React |
| --- | --- | --- |
| **تشغيل / إيقاف** | اكتب اسمه لتشغيله واحذفه لإيقافه: <code dir="ltr">&lt;dz-button loading&gt;</code> | <code dir="ltr">&lt;DzButton loading&gt;</code> أو <code dir="ltr">loading={busy}</code> |
| **اختيار** | كلمة من عدة كلمات: <code dir="ltr">size="small"</code> | <code dir="ltr">size="small"</code> |
| **نص أو رقم** | <code dir="ltr">label="الميزانية"</code> و <code dir="ltr">value="60"</code> | <code dir="ltr">label="الميزانية"</code> و <code dir="ltr">value={60}</code> |

</div>

</details>

<details><summary dir="rtl"><b>تغيير خيار لاحقًا من الكود</b></summary>

<div dir="rtl">

استخدم الاسم نفسه:

</div>

```js
const button = document.querySelector('dz-button');
button.loading = true;
```

</details>

<details><summary dir="rtl"><b>معرفة ما فعله المستخدم</b></summary>

<div dir="rtl">

كل مكوّن يخبرك بحدث:

</div>

```js
document.querySelector('dz-input').addEventListener('input', (event) => {
  console.log(event.target.value);
});
```

</details>

<details><summary dir="rtl"><b>وضع أيقونة داخل المكوّن</b></summary>

<div dir="rtl">

استخدم <code dir="ltr">slot</code>:

</div>

```html
<dz-button variant="secondary">
  <svg slot="start" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
  أضف منتجًا
</dz-button>
```

</details>

<details><summary dir="rtl"><b>تجربة الخيارات بنفسك</b></summary>

<div dir="rtl">

في صفحة المشروع نافذة لكل مكوّن: غيّر ما تريد، ثم انسخ الكود الناتج. لفتحها على جهازك، افتح Terminal في المجلد الذي حمّلته، واكتب <code dir="ltr">npx serve docs</code>، ثم افتح العنوان الذي يظهر.

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/options-ar-dark.webp">
  <img src="assets/options-ar-light.webp" alt="نافذة dz-stat-card: المكوّن والكود وأداة تحكم لكل خيار" width="100%">
</picture>

</details>

<div dir="rtl">

## 4. غيّر لونًا واحدًا

</div>

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/color-ar-still.webp">
  <img src="assets/guide/color-ar.webp" alt="تتغير قيمة --dz-brand فيتغير معها الزر والحلقة وشريط القيمة والشخصية" width="100%">
</picture>
</p>

<div dir="rtl">

اكتبه مرة واحدة في ملف CSS الخاص بك بعد <code dir="ltr">theme.css</code>. كل شيء يتبعه، في الفاتح والداكن، ويبقى مقروءًا.

</div>

```css
:root {
  --dz-brand: #0b7a5b;
}
```

<details><summary dir="rtl"><b>شاهد أربعة ألوان</b></summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/colors-dark.webp">
  <img src="assets/colors-light.webp" alt="المكوّنات نفسها بالأزرق والأخضر والبرتقالي والبنفسجي" width="100%">
</picture>

</details>

<details><summary dir="rtl"><b>تغيير أكثر من اللون</b></summary>

<div dir="rtl">

كل لون وزاوية ومدة حركة متغيّر CSS في [<code dir="ltr">theme.css</code>](src/theme.css)، ويمكنك استخدامه في تصميمك أيضًا: <code dir="ltr">var(--dz-color-bg-subtle)</code>. ويمكن تغيير جزء واحد من مكوّن واحد من الخارج:

</div>

```css
dz-card::part(card) {
  border-radius: 0.5rem;
}
```

</details>

<div dir="rtl">

## 5. إنجليزي أو داكن

</div>

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/turn-ar-still.webp">
  <img src="assets/guide/turn-ar.webp" alt="بطاقة تنقلب من العربية إلى الإنجليزية ثم من الفاتح إلى الداكن، وفي كل مرة يتغير سطر واحد" width="100%">
</picture>
</p>

<div dir="rtl">

تتبع المكوّنات لغة الصفحة واتجاهها، وتتحدث بها مع قارئات الشاشة. للعربية:

</div>

```html
<html lang="ar" dir="rtl">
```

<div dir="rtl">

وللإنجليزية:

</div>

```html
<html lang="en">
```

<div dir="rtl">

يتبع الوضع الداكن إعداد الجهاز من نفسه. ولتختاره أنت:

</div>

```html
<html lang="ar" dir="rtl" data-theme="dark">
```

<div dir="rtl">

## المكوّنات الخمسة والثلاثون

| | |
| --- | --- |
| **الأفعال والتنقل** | [button](COMPONENTS.ar.md#button) · [segmented](COMPONENTS.ar.md#segmented) · [menu](COMPONENTS.ar.md#menu) · [tabs](COMPONENTS.ar.md#tabs) · [accordion](COMPONENTS.ar.md#accordion) · [steps](COMPONENTS.ar.md#steps) · [pagination](COMPONENTS.ar.md#pagination) · [breadcrumb](COMPONENTS.ar.md#breadcrumb) |
| **النماذج** | [input](COMPONENTS.ar.md#input) · [otp](COMPONENTS.ar.md#otp) · [select](COMPONENTS.ar.md#select) · [radio](COMPONENTS.ar.md#radio) · [checkbox](COMPONENTS.ar.md#checkbox) · [switch](COMPONENTS.ar.md#switch) · [slider](COMPONENTS.ar.md#slider) · [stepper](COMPONENTS.ar.md#stepper) · [rating](COMPONENTS.ar.md#rating) · [textarea](COMPONENTS.ar.md#textarea) · [file-drop](COMPONENTS.ar.md#file-drop) |
| **عرض البيانات** | [stat-card](COMPONENTS.ar.md#stat-card) · [card](COMPONENTS.ar.md#card) · [timeline](COMPONENTS.ar.md#timeline) · [empty-state](COMPONENTS.ar.md#empty-state) · [ring](COMPONENTS.ar.md#ring) · [number](COMPONENTS.ar.md#number) · [avatar](COMPONENTS.ar.md#avatar) · [badge](COMPONENTS.ar.md#badge) · [tag](COMPONENTS.ar.md#tag) · [skeleton](COMPONENTS.ar.md#skeleton) |
| **الاستجابة** | [message](COMPONENTS.ar.md#message) · [toast](COMPONENTS.ar.md#toast) · [dialog](COMPONENTS.ar.md#dialog) · [progress](COMPONENTS.ar.md#progress) · [tooltip](COMPONENTS.ar.md#tooltip) · [spinner](COMPONENTS.ar.md#spinner) |

## معلومات مفيدة

</div>

<details><summary dir="rtl"><b>نموذج كامل جاهز للنسخ</b></summary>

<div dir="rtl">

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

</details>

<details><summary dir="rtl"><b>المتصفحات ولوحة المفاتيح والأمان</b></summary>

<div dir="rtl">

- **المتصفحات:** Chrome و Edge 123، و Firefox 129، و Safari 18، وما بعدها.
- **لوحة المفاتيح وقارئات الشاشة:** كل مكوّن يعمل بلوحة المفاتيح وحدها، وله اسم وحالة تقرؤهما قارئات الشاشة. والحقل الذي ليس له عنوان ظاهر يأخذ اسمه من <code dir="ltr">aria-label</code>.
- **حركة أقل:** من يطلب من جهازه حركة أقل يحصل عليها.
- **الأمان:** لا يُرسل شيء ولا يُحفظ ولا يُتتبع، ويعمل كل شيء مع سياسة أمان صارمة. التفاصيل في [SECURITY.md](SECURITY.md).
- **العمل مع React على الخادم:** تعمل هذه النسخة في المتصفح. إذا كان تطبيقك يرسم الصفحات على الخادم أيضًا، فحمّل المكوّنات في المتصفح فقط.

</div>

</details>

<details><summary dir="rtl"><b>إذا لم يظهر شيء</b></summary>

<div dir="rtl">

- **الوسوم تظهر نصًا عاديًا:** لم يُعثر على <code dir="ltr">dezuno.js</code>. تأكد من أن المجلد بجانب صفحتك اسمه <code dir="ltr">dezuno</code>.
- **لا توجد ألوان:** ملف <code dir="ltr">theme.css</code> غير موجود، أو يأتي بعد ملف CSS الخاص بك.
- **مكوّن يبتلع ما بعده:** لم يُغلق. اكتب <code dir="ltr">&lt;dz-input&gt;&lt;/dz-input&gt;</code> وليس <code dir="ltr">&lt;dz-input /&gt;</code>.
- **رقم لا يعمل في React:** ضعه بين قوسين: <code dir="ltr">value={60}</code> وليس <code dir="ltr">value="60"</code>.

</div>

</details>

<div dir="rtl">

## النسخة الكاملة

</div>

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/guide/end-ar-still.webp">
  <img src="assets/guide/end-ar.webp" alt="الشخصية تغمز وتلوّح بجانب عبارة: والآن دورك أنت" width="100%">
</picture>
</p>

<div dir="rtl">

تستخدم نسخة Dezuno الكاملة الأسماء نفسها وإعداد اللون نفسه، فينتقل معك كل ما تبنيه هنا. وتضيف الجداول والرسوم البيانية والتقويم والمحادثة وصفحات جاهزة، مع Next.js و Angular وملف Figma. وهي متاحة عند الطلب.

[**اطلب النسخة الكاملة على LinkedIn**](https://www.linkedin.com/in/mohamedibrahimdesigner) · [**شاركنا رأيك**](https://github.com/mibrahimdesign/dezuno-design-system/issues/new/choose)

## الرخصة

رخصة الاستخدام هي [MIT](LICENSE). استخدمه في أعمالك الخاصة والمدفوعة. وللخط والصورة و Lit رخص حرة خاصة بها في [NOTICE.md](NOTICE.md).

تصميم وتطوير [**محمد إبراهيم**](https://www.linkedin.com/in/mohamedibrahimdesigner).

</div>
