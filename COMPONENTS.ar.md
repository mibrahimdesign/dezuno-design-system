<div dir="rtl">

# كل المكوّنات وخياراتها

[العودة إلى البداية](README.ar.md) · [English](COMPONENTS.md)

يعرض كل جزء هنا فائدة المكوّن والكود الخاص به وجميع خياراته. ويمكنك أيضًا في صفحة المشروع أن تضغط على اسم أي مكوّن وتشغّل خياراته بنفسك، فيتغير الكود معك.

## كيف تشغّل أي خيار

يُكتب الخيار داخل الوسم، وهو واحد من ثلاثة أنواع:

| النوع | في HTML | في React |
| --- | --- | --- |
| **تشغيل / إيقاف** | اكتب اسمه: <code dir="ltr">&lt;dz-button loading&gt;</code>، واحذفه لإيقافه. | <code dir="ltr">&lt;DzButton loading&gt;</code> أو <code dir="ltr">loading={busy}</code> |
| **اختيار** | كلمة من الكلمات الموجودة في الجدول: <code dir="ltr">size="small"</code> | <code dir="ltr">size="small"</code> |
| **نص أو رقم** | <code dir="ltr">label="المدينة"</code> و <code dir="ltr">value="60"</code> | <code dir="ltr">label="المدينة"</code> و <code dir="ltr">value={60}</code> |

ويمكن تغيير أي خيار لاحقًا من الكود بالاسم نفسه:

</div>

```js
const button = document.querySelector('dz-button');
button.loading = true;
```

<div dir="rtl">

كل **slot** مكان داخل المكوّن تضع فيه شيئًا من عندك، مثل أيقونة. وكل **event** حدث يخبر صفحتك بما فعله المستخدم. وفي React يُكتب الحدث مسبوقًا بـ on: فيصبح <code dir="ltr">change</code> هو <code dir="ltr">onChange</code>، و <code dir="ltr">complete</code> هو <code dir="ltr">onComplete</code>.

</div>

```js
document.querySelector('dz-select').addEventListener('change', (event) => {
  console.log(event.target.value);
});
```

<div dir="rtl">

## المحتويات

- **الأفعال والتنقل**: [button](#button) · [segmented](#segmented) · [menu](#menu) · [tabs](#tabs) · [accordion](#accordion) · [steps](#steps) · [pagination](#pagination) · [breadcrumb](#breadcrumb)
- **النماذج**: [input](#input) · [otp](#otp) · [select](#select) · [radio](#radio) · [checkbox](#checkbox) · [switch](#switch) · [slider](#slider) · [stepper](#stepper) · [rating](#rating) · [textarea](#textarea) · [file-drop](#file-drop)
- **عرض البيانات**: [stat-card](#stat-card) · [card](#card) · [timeline](#timeline) · [empty-state](#empty-state) · [ring](#ring) · [number](#number) · [avatar](#avatar) · [badge](#badge) · [tag](#tag) · [skeleton](#skeleton)
- **الاستجابة**: [message](#message) · [toast](#toast) · [dialog](#dialog) · [progress](#progress) · [tooltip](#tooltip) · [spinner](#spinner)

## الأفعال والتنقل

<h3 align="right">button</h3>

ينفّذ إجراءً في الصفحة نفسها. للانتقال إلى صفحة أخرى استخدم رابطًا.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/button-ar-dark.webp"><img src="assets/parts/button-ar-light.webp" alt="" width="528"></picture></p>

</div>

```html
<dz-button variant="accent" size="large">حفظ التغييرات</dz-button>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzButton } from 'dezuno-design-system/react';

export const Example = () => (
  <DzButton variant="accent" size="large">حفظ التغييرات</DzButton>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">variant</code> | <code dir="ltr">primary</code> <code dir="ltr">accent</code> <code dir="ltr">secondary</code> <code dir="ltr">destructive</code> | <code dir="ltr">primary</code> | درجة الأهمية، و accent يأخذ لونك الأساسي |
| <code dir="ltr">look</code> | <code dir="ltr">fill</code> <code dir="ltr">outline</code> <code dir="ltr">subtle</code> | <code dir="ltr">fill</code> | ممتلئ، أو بإطار فقط، أو نص فقط |
| <code dir="ltr">size</code> | <code dir="ltr">small</code> <code dir="ltr">medium</code> <code dir="ltr">large</code> | <code dir="ltr">large</code> | الحجم |
| <code dir="ltr">loading</code> | تشغيل / إيقاف | متوقف | مشغول: علامة دوران ولا يقبل ضغطة ثانية |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | غير متاح |
| <code dir="ltr">block</code> | تشغيل / إيقاف | متوقف | بعرض المكان كله |
| <code dir="ltr">type</code> | <code dir="ltr">button</code> <code dir="ltr">submit</code> <code dir="ltr">reset</code> | <code dir="ltr">button</code> | ما يفعله بالنموذج المحيط به |
| <code dir="ltr">label</code> | نص |  | اسم لقارئات الشاشة إذا كان أيقونة فقط |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">start</code> | أيقونة قبل النص |
| <code dir="ltr">end</code> | أيقونة بعد النص |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">click</code> | عند الضغط |

<h3 align="right">segmented</h3>

اختيار واحد من خيارين إلى خمسة، كلها ظاهرة.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/segmented-ar-dark.webp"><img src="assets/parts/segmented-ar-light.webp" alt="" width="242"></picture></p>

</div>

```html
<dz-segmented value="week" label="الفترة">
  <dz-segment value="day">يوم</dz-segment>
  <dz-segment value="week">أسبوع</dz-segment>
  <dz-segment value="month">شهر</dz-segment>
</dz-segmented>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzSegment, DzSegmented } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSegmented value="week" label="الفترة">
    <DzSegment value="day">يوم</DzSegment>
    <DzSegment value="week">أسبوع</DzSegment>
    <DzSegment value="month">شهر</DzSegment>
  </DzSegmented>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">value</code> | نص |  | قيمة الخيار المحدد |
| <code dir="ltr">label</code> | نص |  | اسمه لقارئات الشاشة |

**<code dir="ltr">&lt;dz-segment&gt;</code>**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">value</code> | نص |  | قيمته |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | لا يمكن اختياره |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">start</code> | أيقونة قبل النص |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">input</code> | مع كل تغيير أثناء الكتابة أو السحب |
| <code dir="ltr">change</code> | عند اعتماد القيمة الجديدة |

<h3 align="right">menu</h3>

قائمة إجراءات قصيرة خلف زر.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/menu-ar-dark.webp"><img src="assets/parts/menu-ar-light.webp" alt="" width="310"></picture></p>

</div>

```html
<dz-menu label="خيارات">
  <dz-button slot="trigger" variant="secondary">خيارات</dz-button>
  <dz-menu-item id="rename">إعادة التسمية</dz-menu-item>
  <dz-menu-item variant="destructive">حذف</dz-menu-item>
</dz-menu>

<script type="module">
  document.querySelector("#rename").addEventListener("click", () => {
    console.log("Rename was chosen");
  });
</script>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzButton, DzMenu, DzMenuItem } from 'dezuno-design-system/react';

export const Example = () => (
  <DzMenu label="خيارات">
    <DzButton slot="trigger" variant="secondary">خيارات</DzButton>
    <DzMenuItem id="rename">إعادة التسمية</DzMenuItem>
    <DzMenuItem variant="destructive">حذف</DzMenuItem>
  </DzMenu>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">open</code> | تشغيل / إيقاف | متوقف | مفتوحة أو مغلقة، ومعها show() و close() |
| <code dir="ltr">label</code> | نص |  | اسمه لقارئات الشاشة |

**<code dir="ltr">&lt;dz-menu-item&gt;</code>**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">variant</code> | <code dir="ltr">default</code> <code dir="ltr">destructive</code> | <code dir="ltr">default</code> | destructive لما لا يمكن التراجع عنه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | لا يمكن اختياره |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">start</code> | أيقونة قبل النص |
| <code dir="ltr">end</code> | أيقونة بعد النص |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">trigger</code> | الزر الذي يفتحها |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">click</code> | على العنصر الذي اختير |

<h3 align="right">tabs</h3>

أجزاء من صفحة واحدة، يظهر منها جزء في كل مرة. للتبويب ولوحته القيمة نفسها.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/tabs-ar-dark.webp"><img src="assets/parts/tabs-ar-light.webp" alt="" width="434"></picture></p>

</div>

```html
<dz-tabs value="overview" label="المشروع">
  <dz-tab value="overview">نظرة عامة</dz-tab>
  <dz-tab value="files">الملفات</dz-tab>
  <dz-tab-panel value="overview">الإطلاق في موعده.</dz-tab-panel>
  <dz-tab-panel value="files">12 ملفًا.</dz-tab-panel>
</dz-tabs>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzTab, DzTabPanel, DzTabs } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTabs value="overview" label="المشروع">
    <DzTab value="overview">نظرة عامة</DzTab>
    <DzTab value="files">الملفات</DzTab>
    <DzTabPanel value="overview">الإطلاق في موعده.</DzTabPanel>
    <DzTabPanel value="files">12 ملفًا.</DzTabPanel>
  </DzTabs>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">value</code> | نص |  | قيمة التبويب المفتوح |
| <code dir="ltr">label</code> | نص |  | اسمه لقارئات الشاشة |

**<code dir="ltr">&lt;dz-tab&gt;</code>**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">value</code> | نص |  | تربطه بلوحته |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | لا يمكن فتحه |

**<code dir="ltr">&lt;dz-tab-panel&gt;</code>**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">value</code> | نص |  | قيمة التبويب الخاص بها |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">change</code> | عند اعتماد القيمة الجديدة |

<h3 align="right">accordion</h3>

عنوان يفتح النص الذي تحته.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/accordion-ar-dark.webp"><img src="assets/parts/accordion-ar-light.webp" alt="" width="434"></picture></p>

</div>

```html
<dz-accordion heading="هل يعمل بالعربية؟" open>
  نعم، ضع dir="rtl" في الصفحة.
</dz-accordion>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzAccordion } from 'dezuno-design-system/react';

export const Example = () => (
  <DzAccordion heading="هل يعمل بالعربية؟" open>
    نعم، ضع dir="rtl" في الصفحة.
  </DzAccordion>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">heading</code> | نص |  | النص الظاهر دائمًا |
| <code dir="ltr">open</code> | تشغيل / إيقاف | متوقف | مفتوح أو مغلق |
| <code dir="ltr">name</code> | نص |  | ما يحمل الاسم نفسه يغلق بعضه بعضًا |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">toggle</code> | عند الفتح أو الإغلاق |

<h3 align="right">steps</h3>

موضع المستخدم في مهمة من عدة مراحل.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/steps-ar-dark.webp"><img src="assets/parts/steps-ar-light.webp" alt="" width="530"></picture></p>

</div>

```html
<dz-steps current="2" label="الطلب">
  <dz-step heading="السلة" help="ثلاثة منتجات"></dz-step>
  <dz-step heading="العنوان" help="مكان التوصيل"></dz-step>
  <dz-step heading="الدفع"></dz-step>
</dz-steps>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzStep, DzSteps } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSteps current={2} label="الطلب">
    <DzStep heading="السلة" help="ثلاثة منتجات"></DzStep>
    <DzStep heading="العنوان" help="مكان التوصيل"></DzStep>
    <DzStep heading="الدفع"></DzStep>
  </DzSteps>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">current</code> | رقم | <code dir="ltr">1</code> | المرحلة الحالية بدءًا من 1، وواحد بعد الأخيرة يعني اكتمالها كلها |
| <code dir="ltr">label</code> | نص |  | اسمه لقارئات الشاشة |

**<code dir="ltr">&lt;dz-step&gt;</code>**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">heading</code> | نص |  | اسمها |
| <code dir="ltr">help</code> | نص |  | سطر قصير تحتها |

<h3 align="right">pagination</h3>

صفحات قائمة طويلة.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/pagination-ar-dark.webp"><img src="assets/parts/pagination-ar-light.webp" alt="" width="442"></picture></p>

</div>

```html
<dz-pagination page="2" pages="12"></dz-pagination>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzPagination } from 'dezuno-design-system/react';

export const Example = () => (
  <DzPagination page={2} pages={12}></DzPagination>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">page</code> | رقم | <code dir="ltr">1</code> | الصفحة المفتوحة |
| <code dir="ltr">pages</code> | رقم | <code dir="ltr">1</code> | عدد الصفحات |
| <code dir="ltr">label</code> | نص |  | اسمه لقارئات الشاشة |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">change</code> | عند اختيار صفحة أخرى، واقرأ page |

<h3 align="right">breadcrumb</h3>

الطريق من الصفحة الرئيسية إلى هنا، والأخير هو الصفحة الحالية.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/breadcrumb-ar-dark.webp"><img src="assets/parts/breadcrumb-ar-light.webp" alt="" width="292"></picture></p>

</div>

```html
<dz-breadcrumb>
  <a href="/">الرئيسية</a>
  <a href="/projects">المشاريع</a>
  <span>إطلاق الربيع</span>
</dz-breadcrumb>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzBreadcrumb } from 'dezuno-design-system/react';

export const Example = () => (
  <DzBreadcrumb>
    <a href="/">الرئيسية</a>
    <a href="/projects">المشاريع</a>
    <span>إطلاق الربيع</span>
  </DzBreadcrumb>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">label</code> | نص |  | اسمه لقارئات الشاشة |

## النماذج

<h3 align="right">input</h3>

سطر واحد من النص.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/input-ar-dark.webp"><img src="assets/parts/input-ar-light.webp" alt="" width="434"></picture></p>

</div>

```html
<dz-input label="البريد الإلكتروني" type="email" name="email" help="لإرسال الإيصال فقط." placeholder="salma@example.com"></dz-input>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzInput } from 'dezuno-design-system/react';

export const Example = () => (
  <DzInput label="البريد الإلكتروني" type="email" name="email" help="لإرسال الإيصال فقط." placeholder="salma@example.com"></DzInput>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">label</code> | نص |  | النص فوق الحقل |
| <code dir="ltr">help</code> | نص |  | سطر توضيح تحت الحقل |
| <code dir="ltr">error</code> | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| <code dir="ltr">name</code> | نص |  | الاسم الذي يُرسل مع النموذج |
| <code dir="ltr">required</code> | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | غير متاح |
| <code dir="ltr">value</code> | نص |  | المكتوب في الحقل |
| <code dir="ltr">type</code> | <code dir="ltr">text</code> <code dir="ltr">email</code> <code dir="ltr">password</code> <code dir="ltr">search</code> <code dir="ltr">tel</code> <code dir="ltr">url</code> <code dir="ltr">number</code> | <code dir="ltr">text</code> | نوع المطلوب، ولوحة المفاتيح على الهاتف |
| <code dir="ltr">placeholder</code> | نص |  | مثال داخل الحقل الفارغ |
| <code dir="ltr">size</code> | <code dir="ltr">small</code> <code dir="ltr">medium</code> <code dir="ltr">large</code> | <code dir="ltr">medium</code> | الحجم |
| <code dir="ltr">readonly</code> | تشغيل / إيقاف | متوقف | للقراءة والنسخ فقط |
| <code dir="ltr">autocomplete</code> | نص |  | ما يملؤه المتصفح. اكتب off أو new-password للبيانات السرية |
| <code dir="ltr">pattern</code> | نص |  | قاعدة للقيمة كلها كما في HTML |
| <code dir="ltr">minlength</code> | رقم |  | أقل عدد من الحروف |
| <code dir="ltr">maxlength</code> | رقم |  | أكبر عدد من الحروف |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">start</code> | أيقونة قبل النص |
| <code dir="ltr">end</code> | أيقونة بعد النص |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">input</code> | مع كل تغيير أثناء الكتابة أو السحب |
| <code dir="ltr">change</code> | عند اعتماد القيمة الجديدة |

<h3 align="right">otp</h3>

رمز مرسل في رسالة. يعرض جواب الخادم ولا يقرر بنفسه.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/otp-ar-dark.webp"><img src="assets/parts/otp-ar-light.webp" alt="" width="378"></picture></p>

</div>

```html
<dz-otp label="الرمز المرسل إلى هاتفك" name="code" length="6"></dz-otp>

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

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzOtp } from 'dezuno-design-system/react';

export const Example = () => (
  <DzOtp label="الرمز المرسل إلى هاتفك" name="code" length={6}></DzOtp>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">label</code> | نص |  | النص فوق الحقل |
| <code dir="ltr">help</code> | نص |  | سطر توضيح تحت الحقل |
| <code dir="ltr">error</code> | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| <code dir="ltr">name</code> | نص |  | الاسم الذي يُرسل مع النموذج |
| <code dir="ltr">required</code> | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | غير متاح |
| <code dir="ltr">state</code> | <code dir="ltr">checking</code> <code dir="ltr">right</code> <code dir="ltr">wrong</code> |  | ما تعرفه عن الرمز |
| <code dir="ltr">message</code> | نص |  | يظهر تحت الحقل مع الحالة |
| <code dir="ltr">length</code> | رقم | <code dir="ltr">6</code> | عدد الأرقام |
| <code dir="ltr">value</code> | نص |  | الأرقام المكتوبة |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">complete</code> | عند كتابة آخر رقم |
| <code dir="ltr">input</code> | مع كل تغيير أثناء الكتابة أو السحب |
| <code dir="ltr">change</code> | عند اعتماد القيمة الجديدة |

<h3 align="right">select</h3>

اختيار واحد من خيارات كثيرة.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/select-ar-dark.webp"><img src="assets/parts/select-ar-light.webp" alt="" width="434"></picture></p>

</div>

```html
<dz-select label="المدينة" name="city" placeholder="اختر مدينة">
  <dz-option value="cairo">القاهرة</dz-option>
  <dz-option value="riyadh">الرياض</dz-option>
</dz-select>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzOption, DzSelect } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSelect label="المدينة" name="city" placeholder="اختر مدينة">
    <DzOption value="cairo">القاهرة</DzOption>
    <DzOption value="riyadh">الرياض</DzOption>
  </DzSelect>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">label</code> | نص |  | النص فوق الحقل |
| <code dir="ltr">help</code> | نص |  | سطر توضيح تحت الحقل |
| <code dir="ltr">error</code> | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| <code dir="ltr">name</code> | نص |  | الاسم الذي يُرسل مع النموذج |
| <code dir="ltr">required</code> | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | غير متاح |
| <code dir="ltr">value</code> | نص |  | قيمة الخيار المحدد |
| <code dir="ltr">placeholder</code> | نص |  | يظهر إلى أن يختار المستخدم |
| <code dir="ltr">size</code> | <code dir="ltr">small</code> <code dir="ltr">medium</code> <code dir="ltr">large</code> | <code dir="ltr">medium</code> | الحجم |

**<code dir="ltr">&lt;dz-option&gt;</code>**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">value</code> | نص |  | قيمته |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | لا يمكن اختياره |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">start</code> | أيقونة قبل النص |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">input</code> | مع كل تغيير أثناء الكتابة أو السحب |
| <code dir="ltr">change</code> | عند اعتماد القيمة الجديدة |

<h3 align="right">radio</h3>

اختيار واحد من عدد قليل، مع مكان للتوضيح.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/radio-ar-dark.webp"><img src="assets/parts/radio-ar-light.webp" alt="" width="261"></picture></p>

</div>

```html
<dz-radio-group label="التوصيل" name="delivery" value="express">
  <dz-radio value="standard" help="من ثلاثة إلى خمسة أيام، مجانًا">عادي</dz-radio>
  <dz-radio value="express" help="غدًا، مقابل 6 دولارات">سريع</dz-radio>
</dz-radio-group>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzRadio, DzRadioGroup } from 'dezuno-design-system/react';

export const Example = () => (
  <DzRadioGroup label="التوصيل" name="delivery" value="express">
    <DzRadio value="standard" help="من ثلاثة إلى خمسة أيام، مجانًا">عادي</DzRadio>
    <DzRadio value="express" help="غدًا، مقابل 6 دولارات">سريع</DzRadio>
  </DzRadioGroup>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">label</code> | نص |  | النص فوق الحقل |
| <code dir="ltr">help</code> | نص |  | سطر توضيح تحت الحقل |
| <code dir="ltr">error</code> | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| <code dir="ltr">name</code> | نص |  | الاسم الذي يُرسل مع النموذج |
| <code dir="ltr">required</code> | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | غير متاح |
| <code dir="ltr">value</code> | نص |  | قيمة الخيار المحدد |

**<code dir="ltr">&lt;dz-radio&gt;</code>**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">value</code> | نص |  | قيمته |
| <code dir="ltr">help</code> | نص |  | سطر تحت نصه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | لا يمكن اختياره |
| <code dir="ltr">checked</code> | تشغيل / إيقاف | متوقف | محدد، والمجموعة تتولى ذلك |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">input</code> | مع كل تغيير أثناء الكتابة أو السحب |
| <code dir="ltr">change</code> | عند اعتماد القيمة الجديدة |

<h3 align="right">checkbox</h3>

نعم أو لا، أو عدة اختيارات من قائمة. نصه يُكتب بين الوسمين.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/checkbox-ar-dark.webp"><img src="assets/parts/checkbox-ar-light.webp" alt="" width="260"></picture></p>

</div>

```html
<dz-checkbox name="letter" checked>أرسلوا إليّ النشرة الشهرية</dz-checkbox>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzCheckbox } from 'dezuno-design-system/react';

export const Example = () => (
  <DzCheckbox name="letter" checked>أرسلوا إليّ النشرة الشهرية</DzCheckbox>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">checked</code> | تشغيل / إيقاف | متوقف | محدد أو لا |
| <code dir="ltr">indeterminate</code> | تشغيل / إيقاف | متوقف | بعض ما يمثله وليس كله |
| <code dir="ltr">value</code> | نص | <code dir="ltr">on</code> | ما يُرسل مع النموذج عند تحديده |
| <code dir="ltr">help</code> | نص |  | سطر توضيح تحت الحقل |
| <code dir="ltr">error</code> | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| <code dir="ltr">name</code> | نص |  | الاسم الذي يُرسل مع النموذج |
| <code dir="ltr">required</code> | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | غير متاح |
| <code dir="ltr">label</code> | نص |  | اسمه لقارئات الشاشة |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">input</code> | مع كل تغيير أثناء الكتابة أو السحب |
| <code dir="ltr">change</code> | عند اعتماد القيمة الجديدة |

<h3 align="right">switch</h3>

يشغّل إعدادًا أو يوقفه في الحال.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/switch-ar-dark.webp"><img src="assets/parts/switch-ar-light.webp" alt="" width="242"></picture></p>

</div>

```html
<dz-switch name="quiet" checked>ساعات الهدوء</dz-switch>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzSwitch } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSwitch name="quiet" checked>ساعات الهدوء</DzSwitch>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">checked</code> | تشغيل / إيقاف | متوقف | يعمل أو متوقف |
| <code dir="ltr">value</code> | نص | <code dir="ltr">on</code> | ما يُرسل مع النموذج عند تشغيله |
| <code dir="ltr">help</code> | نص |  | سطر توضيح تحت الحقل |
| <code dir="ltr">error</code> | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| <code dir="ltr">name</code> | نص |  | الاسم الذي يُرسل مع النموذج |
| <code dir="ltr">required</code> | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | غير متاح |
| <code dir="ltr">label</code> | نص |  | اسمه لقارئات الشاشة |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">input</code> | مع كل تغيير أثناء الكتابة أو السحب |
| <code dir="ltr">change</code> | عند اعتماد القيمة الجديدة |

<h3 align="right">slider</h3>

قيمة لا يلزم أن تكون دقيقة.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/slider-ar-dark.webp"><img src="assets/parts/slider-ar-light.webp" alt="" width="434"></picture></p>

</div>

```html
<dz-slider label="الميزانية" name="budget" value="60" unit="%" shown></dz-slider>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzSlider } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSlider label="الميزانية" name="budget" value={60} unit="%" shown></DzSlider>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">label</code> | نص |  | النص فوق الحقل |
| <code dir="ltr">help</code> | نص |  | سطر توضيح تحت الحقل |
| <code dir="ltr">error</code> | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| <code dir="ltr">name</code> | نص |  | الاسم الذي يُرسل مع النموذج |
| <code dir="ltr">required</code> | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | غير متاح |
| <code dir="ltr">value</code> | رقم | <code dir="ltr">0</code> | القيمة الحالية |
| <code dir="ltr">min</code> | رقم | <code dir="ltr">0</code> | أصغر قيمة |
| <code dir="ltr">max</code> | رقم | <code dir="ltr">100</code> | أكبر قيمة |
| <code dir="ltr">step</code> | رقم | <code dir="ltr">1</code> | مقدار الخطوة |
| <code dir="ltr">shown</code> | تشغيل / إيقاف | متوقف | يكتب القيمة بجانب العنوان |
| <code dir="ltr">unit</code> | نص |  | تُكتب بعد الرقم |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">input</code> | مع كل تغيير أثناء الكتابة أو السحب |
| <code dir="ltr">change</code> | عند اعتماد القيمة الجديدة |

<h3 align="right">stepper</h3>

رقم صغير، مثل الكمية.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/stepper-ar-dark.webp"><img src="assets/parts/stepper-ar-light.webp" alt="" width="242"></picture></p>

</div>

```html
<dz-stepper label="الكمية" name="count" value="2" min="1" max="9"></dz-stepper>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzStepper } from 'dezuno-design-system/react';

export const Example = () => (
  <DzStepper label="الكمية" name="count" value={2} min={1} max={9}></DzStepper>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">label</code> | نص |  | النص فوق الحقل |
| <code dir="ltr">help</code> | نص |  | سطر توضيح تحت الحقل |
| <code dir="ltr">error</code> | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| <code dir="ltr">name</code> | نص |  | الاسم الذي يُرسل مع النموذج |
| <code dir="ltr">required</code> | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | غير متاح |
| <code dir="ltr">value</code> | رقم | <code dir="ltr">0</code> | الرقم |
| <code dir="ltr">min</code> | رقم | <code dir="ltr">0</code> | الأصغر |
| <code dir="ltr">max</code> | رقم | <code dir="ltr">99</code> | الأكبر |
| <code dir="ltr">step</code> | رقم | <code dir="ltr">1</code> | مقدار ما تضيفه الضغطة |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">input</code> | مع كل تغيير أثناء الكتابة أو السحب |
| <code dir="ltr">change</code> | عند اعتماد القيمة الجديدة |

<h3 align="right">rating</h3>

نجوم للتقييم أو للعرض.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/rating-ar-dark.webp"><img src="assets/parts/rating-ar-light.webp" alt="" width="242"></picture></p>

</div>

```html
<dz-rating label="كيف كانت التجربة؟" name="score" value="4"></dz-rating>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzRating } from 'dezuno-design-system/react';

export const Example = () => (
  <DzRating label="كيف كانت التجربة؟" name="score" value={4}></DzRating>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">label</code> | نص |  | النص فوق الحقل |
| <code dir="ltr">help</code> | نص |  | سطر توضيح تحت الحقل |
| <code dir="ltr">error</code> | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| <code dir="ltr">name</code> | نص |  | الاسم الذي يُرسل مع النموذج |
| <code dir="ltr">required</code> | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | غير متاح |
| <code dir="ltr">value</code> | رقم | <code dir="ltr">0</code> | عدد النجوم، ومع readonly يمكن كتابة 4.6 |
| <code dir="ltr">max</code> | رقم | <code dir="ltr">5</code> | من كم نجمة |
| <code dir="ltr">readonly</code> | تشغيل / إيقاف | متوقف | للعرض فقط |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">input</code> | مع كل تغيير أثناء الكتابة أو السحب |
| <code dir="ltr">change</code> | عند اعتماد القيمة الجديدة |

<h3 align="right">textarea</h3>

عدة أسطر، ويكبر مع النص.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/textarea-ar-dark.webp"><img src="assets/parts/textarea-ar-light.webp" alt="" width="434"></picture></p>

</div>

```html
<dz-textarea label="ملاحظة لمندوب التوصيل" name="note" placeholder="الطابق الثاني، الباب الأزرق"></dz-textarea>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzTextarea } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTextarea label="ملاحظة لمندوب التوصيل" name="note" placeholder="الطابق الثاني، الباب الأزرق"></DzTextarea>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">label</code> | نص |  | النص فوق الحقل |
| <code dir="ltr">help</code> | نص |  | سطر توضيح تحت الحقل |
| <code dir="ltr">error</code> | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| <code dir="ltr">name</code> | نص |  | الاسم الذي يُرسل مع النموذج |
| <code dir="ltr">required</code> | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | غير متاح |
| <code dir="ltr">value</code> | نص |  | المكتوب في الحقل |
| <code dir="ltr">placeholder</code> | نص |  | مثال داخل الحقل الفارغ |
| <code dir="ltr">rows</code> | رقم | <code dir="ltr">3</code> | الارتفاع في البداية بعدد الأسطر |
| <code dir="ltr">maxlength</code> | رقم |  | أكبر عدد من الحروف |
| <code dir="ltr">readonly</code> | تشغيل / إيقاف | متوقف | للقراءة والنسخ فقط |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">input</code> | مع كل تغيير أثناء الكتابة أو السحب |
| <code dir="ltr">change</code> | عند اعتماد القيمة الجديدة |

<h3 align="right">file-drop</h3>

ملفات بالسحب أو بالاختيار. افحصها مرة أخرى على الخادم.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/file-drop-ar-dark.webp"><img src="assets/parts/file-drop-ar-light.webp" alt="" width="434"></picture></p>

</div>

```html
<dz-file-drop label="الملفات" name="files" accept=".pdf,image/*" limit="10" multiple help="ملف PDF أو صور، حتى 10 ميجابايت لكل ملف"></dz-file-drop>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzFileDrop } from 'dezuno-design-system/react';

export const Example = () => (
  <DzFileDrop label="الملفات" name="files" accept=".pdf,image/*" limit={10} multiple help="ملف PDF أو صور، حتى 10 ميجابايت لكل ملف"></DzFileDrop>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">label</code> | نص |  | النص فوق الحقل |
| <code dir="ltr">help</code> | نص |  | سطر توضيح تحت الحقل |
| <code dir="ltr">error</code> | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| <code dir="ltr">name</code> | نص |  | الاسم الذي يُرسل مع النموذج |
| <code dir="ltr">required</code> | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| <code dir="ltr">disabled</code> | تشغيل / إيقاف | متوقف | غير متاح |
| <code dir="ltr">text</code> | نص |  | السطر الكبير في الداخل |
| <code dir="ltr">multiple</code> | تشغيل / إيقاف | متوقف | أكثر من ملف |
| <code dir="ltr">accept</code> | نص |  | الأنواع المقبولة كما في HTML |
| <code dir="ltr">limit</code> | رقم | <code dir="ltr">0</code> | أكبر ملف بالميجابايت، و 0 يقبل أي حجم |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">change</code> | عند إضافة ملفات أو إزالتها |

## عرض البيانات

<h3 align="right">stat-card</h3>

رقم واحد في لوحة المتابعة، مع تغيّره ومساره.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/stat-card-ar-dark.webp"><img src="assets/parts/stat-card-ar-light.webp" alt="" width="434"></picture></p>

</div>

```html
<dz-stat-card heading="مبيعات هذا الشهر" value="48200" was="41900" format="currency" currency="USD" text="منذ نوفمبر" values="28,31,30,36,34,41,39,48"></dz-stat-card>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzStatCard } from 'dezuno-design-system/react';

export const Example = () => (
  <DzStatCard heading="مبيعات هذا الشهر" value={48200} was={41900} format="currency" currency="USD" text="منذ نوفمبر" values="28,31,30,36,34,41,39,48"></DzStatCard>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">heading</code> | نص |  | ما يُحسب |
| <code dir="ltr">value</code> | رقم | <code dir="ltr">0</code> | الرقم الآن |
| <code dir="ltr">was</code> | رقم | <code dir="ltr">0</code> | الرقم السابق، وتُحسب النسبة منه |
| <code dir="ltr">format</code> | <code dir="ltr">number</code> <code dir="ltr">compact</code> <code dir="ltr">percent</code> <code dir="ltr">currency</code> | <code dir="ltr">number</code> | طريقة كتابته |
| <code dir="ltr">currency</code> | نص | <code dir="ltr">EGP</code> | ثلاثة حروف مثل EGP أو SAR |
| <code dir="ltr">good</code> | <code dir="ltr">up</code> <code dir="ltr">down</code> | <code dir="ltr">up</code> | الاتجاه الجيد، و down لما يُفضَّل أن يقل مثل الشكاوى |
| <code dir="ltr">text</code> | نص |  | بجانب نسبة التغيّر |
| <code dir="ltr">values</code> | نص |  | قيم الخط مفصولة بفواصل: 4,6,5,9 |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">icon</code> | أيقونة بجانب العنوان |

<h3 align="right">card</h3>

يجمع ما ينتمي بعضه إلى بعض في مكان واحد.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/card-ar-dark.webp"><img src="assets/parts/card-ar-light.webp" alt="" width="434"></picture></p>

</div>

```html
<dz-card look="outline">
  <h3 slot="title">كوب مصنوع يدويًا</h3>
  <p slot="subtitle">24 دولارًا</p>
  <p>شُكّل وطُلي في الفسطاط.</p>
  <dz-button slot="footer" variant="accent" size="medium">أضف إلى السلة</dz-button>
</dz-card>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzButton, DzCard } from 'dezuno-design-system/react';

export const Example = () => (
  <DzCard look="outline">
    <h3 slot="title">كوب مصنوع يدويًا</h3>
    <p slot="subtitle">24 دولارًا</p>
    <p>شُكّل وطُلي في الفسطاط.</p>
    <DzButton slot="footer" variant="accent" size="medium">أضف إلى السلة</DzButton>
  </DzCard>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">look</code> | <code dir="ltr">plain</code> <code dir="ltr">soft</code> <code dir="ltr">outline</code> | <code dir="ltr">plain</code> | بلا خلفية، أو بخلفية هادئة، أو بإطار |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">media</code> | صورة بعرض البطاقة |
| <code dir="ltr">title</code> | العنوان |
| <code dir="ltr">subtitle</code> | سطر هادئ تحته |
| <code dir="ltr">footer</code> | الأزرار |

<h3 align="right">timeline</h3>

ما حدث وما يحدث الآن وما سيأتي.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/timeline-ar-dark.webp"><img src="assets/parts/timeline-ar-light.webp" alt="" width="434"></picture></p>

</div>

```html
<dz-timeline>
  <dz-timeline-item heading="تم الطلب" time="9:10"></dz-timeline-item>
  <dz-timeline-item heading="في الطريق" time="الآن" text="يصل قبل السادسة مساءً" status="current"></dz-timeline-item>
  <dz-timeline-item heading="تم التسليم" status="next"></dz-timeline-item>
</dz-timeline>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzTimeline, DzTimelineItem } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTimeline>
    <DzTimelineItem heading="تم الطلب" time="9:10"></DzTimelineItem>
    <DzTimelineItem heading="في الطريق" time="الآن" text="يصل قبل السادسة مساءً" status="current"></DzTimelineItem>
    <DzTimelineItem heading="تم التسليم" status="next"></DzTimelineItem>
  </DzTimeline>
);
```

</details>

<div dir="rtl">

**<code dir="ltr">&lt;dz-timeline-item&gt;</code>**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">heading</code> | نص |  | الحدث |
| <code dir="ltr">text</code> | نص |  | تفاصيل عنه |
| <code dir="ltr">time</code> | نص |  | الوقت كما تكتبه |
| <code dir="ltr">status</code> | <code dir="ltr">done</code> <code dir="ltr">current</code> <code dir="ltr">next</code> <code dir="ltr">problem</code> | <code dir="ltr">done</code> | حالته |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">icon</code> | أيقونتك بدل العلامة |

<h3 align="right">empty-state</h3>

مكان لا شيء فيه بعد، وما يمكن فعله.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/empty-state-ar-dark.webp"><img src="assets/parts/empty-state-ar-light.webp" alt="" width="530"></picture></p>

</div>

```html
<dz-empty-state picture="inbox" heading="لا توجد طلبات بعد" text="يظهر الطلب الأول هنا.">
  <dz-button slot="actions" variant="accent" size="medium">أضف منتجًا</dz-button>
</dz-empty-state>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzButton, DzEmptyState } from 'dezuno-design-system/react';

export const Example = () => (
  <DzEmptyState picture="inbox" heading="لا توجد طلبات بعد" text="يظهر الطلب الأول هنا.">
    <DzButton slot="actions" variant="accent" size="medium">أضف منتجًا</DzButton>
  </DzEmptyState>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">picture</code> | <code dir="ltr">search</code> <code dir="ltr">inbox</code> <code dir="ltr">cart</code> <code dir="ltr">done</code> <code dir="ltr">none</code> | <code dir="ltr">search</code> | الرسم، ويأخذ لونك |
| <code dir="ltr">heading</code> | نص |  | ما الناقص |
| <code dir="ltr">text</code> | نص |  | السبب أو الخطوة التالية |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">actions</code> | زر أو زران |

<h3 align="right">ring</h3>

جزء من كل. نصه يُكتب بين الوسمين.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/ring-ar-dark.webp"><img src="assets/parts/ring-ar-light.webp" alt="" width="322"></picture></p>

</div>

```html
<dz-ring value="72" label="هدف الشهر" size="large">72%</dz-ring>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzRing } from 'dezuno-design-system/react';

export const Example = () => (
  <DzRing value={72} label="هدف الشهر" size="large">72%</DzRing>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">value</code> | رقم | <code dir="ltr">0</code> | المقدار |
| <code dir="ltr">max</code> | رقم | <code dir="ltr">100</code> | من كم |
| <code dir="ltr">tone</code> | <code dir="ltr">brand</code> <code dir="ltr">success</code> <code dir="ltr">warning</code> <code dir="ltr">danger</code> <code dir="ltr">info</code> <code dir="ltr">quiet</code> | <code dir="ltr">brand</code> | معنى اللون |
| <code dir="ltr">size</code> | <code dir="ltr">small</code> <code dir="ltr">medium</code> <code dir="ltr">large</code> | <code dir="ltr">medium</code> | الحجم |
| <code dir="ltr">label</code> | نص |  | اسمه لقارئات الشاشة |

<h3 align="right">number</h3>

رقم تتحرك خاناته إلى القيمة الجديدة.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/number-ar-dark.webp"><img src="assets/parts/number-ar-light.webp" alt="" width="242"></picture></p>

</div>

```html
<dz-number value="128450" format="money" currency="USD"></dz-number>

<script type="module">
  setTimeout(() => {
    document.querySelector("dz-number").value = 131200;
  }, 1000);
</script>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzNumber } from 'dezuno-design-system/react';

export const Example = () => (
  <DzNumber value={128450} format="money" currency="USD"></DzNumber>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">value</code> | رقم | <code dir="ltr">0</code> | الرقم، ومع percent يكون 12 هو 12% |
| <code dir="ltr">format</code> | <code dir="ltr">number</code> <code dir="ltr">money</code> <code dir="ltr">percent</code> <code dir="ltr">short</code> | <code dir="ltr">number</code> | طريقة كتابته بحسب لغة الصفحة |
| <code dir="ltr">currency</code> | نص | <code dir="ltr">EGP</code> | ثلاثة حروف مع money |

<h3 align="right">avatar</h3>

شخص: صورته أو أوائل حروف اسمه.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/avatar-ar-dark.webp"><img src="assets/parts/avatar-ar-light.webp" alt="" width="270"></picture></p>

</div>

```html
<dz-avatar name="سلمى عادل" size="large" color="blue"></dz-avatar>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzAvatar } from 'dezuno-design-system/react';

export const Example = () => (
  <DzAvatar name="سلمى عادل" size="large" color="blue"></DzAvatar>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">name</code> | نص |  | الاسم كاملًا |
| <code dir="ltr">src</code> | نص |  | عنوان الصورة، ومن دونه تظهر الحروف |
| <code dir="ltr">size</code> | <code dir="ltr">small</code> <code dir="ltr">medium</code> <code dir="ltr">large</code> | <code dir="ltr">medium</code> | الحجم |
| <code dir="ltr">color</code> | <code dir="ltr">neutral</code> <code dir="ltr">blue</code> <code dir="ltr">teal</code> <code dir="ltr">green</code> <code dir="ltr">orange</code> <code dir="ltr">red</code> | <code dir="ltr">neutral</code> | الخلفية وراء الحروف |

<h3 align="right">badge</h3>

حالة في كلمة واحدة.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/badge-ar-dark.webp"><img src="assets/parts/badge-ar-light.webp" alt="" width="459"></picture></p>

</div>

```html
<dz-badge variant="success">نشط</dz-badge>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzBadge } from 'dezuno-design-system/react';

export const Example = () => (
  <DzBadge variant="success">نشط</DzBadge>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">variant</code> | <code dir="ltr">neutral</code> <code dir="ltr">primary</code> <code dir="ltr">info</code> <code dir="ltr">success</code> <code dir="ltr">warning</code> <code dir="ltr">error</code> | <code dir="ltr">neutral</code> | معنى اللون |
| <code dir="ltr">look</code> | <code dir="ltr">light</code> <code dir="ltr">solid</code> | <code dir="ltr">light</code> | هادئ أو قوي |

<h3 align="right">tag</h3>

عامل تصفية أو كلمة يمكن إزالتها.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/tag-ar-dark.webp"><img src="assets/parts/tag-ar-light.webp" alt="" width="337"></picture></p>

</div>

```html
<dz-tag removable>القاهرة</dz-tag>

<script type="module">
  document.querySelector("dz-tag").addEventListener("remove", () => {
    console.log("It was taken away");
  });
</script>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzTag } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTag removable>القاهرة</DzTag>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">removable</code> | تشغيل / إيقاف | متوقف | مع زر لإزالته |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">start</code> | أيقونة قبل النص |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">remove</code> | عند الإزالة، و preventDefault() يبقيه |

<h3 align="right">skeleton</h3>

يحجز المكان أثناء التحميل.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/skeleton-ar-dark.webp"><img src="assets/parts/skeleton-ar-light.webp" alt="" width="434"></picture></p>

</div>

```html
<dz-skeleton shape="list"></dz-skeleton>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzSkeleton } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSkeleton shape="list"></DzSkeleton>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">shape</code> | <code dir="ltr">text</code> <code dir="ltr">list</code> <code dir="ltr">card</code> | <code dir="ltr">text</code> | شكل ما سيظهر |
| <code dir="ltr">lines</code> | رقم | <code dir="ltr">3</code> | عدد الأسطر مع text |

## الاستجابة

<h3 align="right">message</h3>

خبر يبقى في الصفحة إلى أن ينتهي أمره.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/message-ar-dark.webp"><img src="assets/parts/message-ar-light.webp" alt="" width="530"></picture></p>

</div>

```html
<dz-message variant="warning" heading="تنتهي خطتك يوم الأحد" closable>
  جدّدها لتحتفظ بملفاتك.
  <dz-button slot="actions" size="medium" variant="secondary" look="outline">تجديد</dz-button>
</dz-message>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzButton, DzMessage } from 'dezuno-design-system/react';

export const Example = () => (
  <DzMessage variant="warning" heading="تنتهي خطتك يوم الأحد" closable>
    جدّدها لتحتفظ بملفاتك.
    <DzButton slot="actions" size="medium" variant="secondary" look="outline">تجديد</DzButton>
  </DzMessage>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">variant</code> | <code dir="ltr">info</code> <code dir="ltr">success</code> <code dir="ltr">warning</code> <code dir="ltr">error</code> <code dir="ltr">neutral</code> | <code dir="ltr">info</code> | نوع الخبر |
| <code dir="ltr">heading</code> | نص |  | الخبر في كلمات قليلة |
| <code dir="ltr">closable</code> | تشغيل / إيقاف | متوقف | مع زر للإغلاق |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">actions</code> | زر أو زران |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">close</code> | عند الإغلاق، و preventDefault() يبقيه |

<h3 align="right">toast</h3>

رد قصير على ما فعله المستخدم. استدعاء واحد ولا يحتاج إلى وسم.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/toast-ar-dark.webp"><img src="assets/parts/toast-ar-light.webp" alt="" width="432"></picture></p>

</div>

```js
Dezuno.toast({
  heading: "نُسخ الرابط",
  text: "يمكن لأي عضو في الفريق فتحه.",
  variant: "success",
  action: { label: "تراجع", run: () => console.log("Undo") },
});
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```js
import { toast } from 'dezuno-design-system/react';

toast({
  heading: "نُسخ الرابط",
  text: "يمكن لأي عضو في الفريق فتحه.",
  variant: "success",
  action: { label: "تراجع", run: () => console.log("Undo") },
});
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">heading</code> | نص |  | الرد في كلمات قليلة |
| <code dir="ltr">text</code> | نص |  | سطر إضافي |
| <code dir="ltr">variant</code> | <code dir="ltr">success</code> <code dir="ltr">info</code> <code dir="ltr">warning</code> <code dir="ltr">error</code> | <code dir="ltr">success</code> | نوع الرد |
| <code dir="ltr">action</code> | object |  | { label, run }: كلمة واحدة للضغط |
| <code dir="ltr">duration</code> | رقم | <code dir="ltr">5000</code> | بالمللي ثانية، و 8000 مع action، و 0 يبقيه |

<h3 align="right">dialog</h3>

سؤال لا بد من إجابته أولًا.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/dialog-ar-dark.webp"><img src="assets/parts/dialog-ar-light.webp" alt="" width="520"></picture></p>

</div>

```html
<dz-dialog heading="هل تريد حذف هذا المشروع؟">
  يمكنك استعادته خلال 30 يومًا.
  <dz-button slot="footer" variant="secondary">إبقاء</dz-button>
  <dz-button slot="footer" variant="destructive">حذف</dz-button>
</dz-dialog>

<script type="module">
  const dialog = document.querySelector("dz-dialog");
  dialog.show();
  for (const button of dialog.querySelectorAll("dz-button")) {
    button.addEventListener("click", () => dialog.close());
  }
</script>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzButton, DzDialog } from 'dezuno-design-system/react';

export const Example = () => (
  <DzDialog heading="هل تريد حذف هذا المشروع؟">
    يمكنك استعادته خلال 30 يومًا.
    <DzButton slot="footer" variant="secondary">إبقاء</DzButton>
    <DzButton slot="footer" variant="destructive">حذف</DzButton>
  </DzDialog>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">open</code> | تشغيل / إيقاف | متوقف | مفتوحة أو مغلقة، ومعها show() و close() |
| <code dir="ltr">heading</code> | نص |  | السؤال |
| <code dir="ltr">locked</code> | تشغيل / إيقاف | متوقف | لا تُغلق إلا بأزرارك |

| slot | ما يوضع فيه |
| --- | --- |
| <code dir="ltr">footer</code> | الأزرار |

| event | متى يحدث |
| --- | --- |
| <code dir="ltr">close</code> | عند الإغلاق |

<h3 align="right">progress</h3>

مدى تقدّم ما يستغرق وقتًا.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/progress-ar-dark.webp"><img src="assets/parts/progress-ar-light.webp" alt="" width="434"></picture></p>

</div>

```html
<dz-progress label="رفع الصور" value="64"></dz-progress>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzProgress } from 'dezuno-design-system/react';

export const Example = () => (
  <DzProgress label="رفع الصور" value={64}></DzProgress>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">value</code> | رقم | <code dir="ltr">0</code> | من 0 إلى 100 |
| <code dir="ltr">label</code> | نص |  | ما الذي يحدث |
| <code dir="ltr">indeterminate</code> | تشغيل / إيقاف | متوقف | المدة غير معروفة |

<h3 align="right">tooltip</h3>

كلمات قليلة إضافية عن شيء واحد، وليست ضرورية.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/tooltip-ar-dark.webp"><img src="assets/parts/tooltip-ar-light.webp" alt="" width="242"></picture></p>

</div>

```html
<dz-tooltip text="يفتح في نافذة جديدة">
  <dz-button variant="secondary">أشِر إليّ</dz-button>
</dz-tooltip>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzButton, DzTooltip } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTooltip text="يفتح في نافذة جديدة">
    <DzButton variant="secondary">أشِر إليّ</DzButton>
  </DzTooltip>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">text</code> | نص |  | النص |

<h3 align="right">spinner</h3>

هناك ما يجري الآن.

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/spinner-ar-dark.webp"><img src="assets/parts/spinner-ar-light.webp" alt="" width="242"></picture></p>

</div>

```html
<dz-spinner size="large" label="تحميل الطلبات"></dz-spinner>
```

<details><summary dir="rtl">الكود نفسه في React</summary>

```jsx
import { DzSpinner } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSpinner size="large" label="تحميل الطلبات"></DzSpinner>
);
```

</details>

<div dir="rtl">

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| <code dir="ltr">size</code> | <code dir="ltr">small</code> <code dir="ltr">medium</code> <code dir="ltr">large</code> | <code dir="ltr">medium</code> | الحجم |
| <code dir="ltr">label</code> | نص |  | اسمه لقارئات الشاشة |

</div>