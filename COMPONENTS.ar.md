# كل المكوّنات وخياراتها

[English](COMPONENTS.md) · [العودة إلى البداية](README.ar.md)

يعرض كل جزء هنا فائدة المكوّن والكود الخاص به وجميع خياراته. ويمكنك أيضًا في صفحة المشروع أن تضغط على اسم أي مكوّن وتشغّل خياراته بنفسك، فيتغير الكود معك.

## كيف تشغّل أي خيار

يُكتب الخيار داخل الوسم، وهو واحد من ثلاثة أنواع:

| النوع | في HTML | في React |
| --- | --- | --- |
| **تشغيل / إيقاف** | اكتب اسمه: `<dz-button loading>`، واحذفه لإيقافه. | `<DzButton loading>` أو `loading={busy}` |
| **اختيار** | كلمة من الكلمات الموجودة في الجدول: `size="small"` | `size="small"` |
| **نص أو رقم** | `label="المدينة"` و `value="60"` | `label="المدينة"` و `value={60}` |

ويمكن تغيير أي خيار لاحقًا من الكود بالاسم نفسه:

```js
const button = document.querySelector('dz-button');
button.loading = true;
```

**slot** هو مكان داخل المكوّن تضع فيه شيئًا من عندك، مثل أيقونة. و **event** هو حدث يخبر صفحتك بما فعله المستخدم. وفي React يُكتب الحدث مسبوقًا بـ on: فيصبح `change` هو `onChange`، و `complete` هو `onComplete`.

```js
document.querySelector('dz-select').addEventListener('change', (event) => {
  console.log(event.target.value);
});
```

## المحتويات

- **الأفعال والتنقل**: [button](#button) · [segmented](#segmented) · [menu](#menu) · [tabs](#tabs) · [accordion](#accordion) · [steps](#steps) · [pagination](#pagination) · [breadcrumb](#breadcrumb)
- **النماذج**: [input](#input) · [otp](#otp) · [select](#select) · [radio](#radio) · [checkbox](#checkbox) · [switch](#switch) · [slider](#slider) · [stepper](#stepper) · [rating](#rating) · [textarea](#textarea) · [file-drop](#file-drop)
- **عرض البيانات**: [stat-card](#stat-card) · [card](#card) · [timeline](#timeline) · [empty-state](#empty-state) · [ring](#ring) · [number](#number) · [avatar](#avatar) · [badge](#badge) · [tag](#tag) · [skeleton](#skeleton)
- **الاستجابة**: [message](#message) · [toast](#toast) · [dialog](#dialog) · [progress](#progress) · [tooltip](#tooltip) · [spinner](#spinner)

## الأفعال والتنقل

### button

ينفّذ إجراءً في الصفحة نفسها. للانتقال إلى صفحة أخرى استخدم رابطًا.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/button-dark.webp"><img src="assets/parts/button-light.webp" alt="" width="564"></picture>

```html
<dz-button variant="accent" size="large">حفظ التغييرات</dz-button>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzButton } from 'dezuno-design-system/react';

export const Example = () => (
  <DzButton variant="accent" size="large">حفظ التغييرات</DzButton>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `variant` | `primary` `accent` `secondary` `destructive` | `primary` | درجة الأهمية، و accent يأخذ لونك الأساسي |
| `look` | `fill` `outline` `subtle` | `fill` | ممتلئ، أو بإطار فقط، أو نص فقط |
| `size` | `small` `medium` `large` | `large` | الحجم |
| `loading` | تشغيل / إيقاف | متوقف | مشغول: علامة دوران ولا يقبل ضغطة ثانية |
| `disabled` | تشغيل / إيقاف | متوقف | غير متاح |
| `block` | تشغيل / إيقاف | متوقف | بعرض المكان كله |
| `type` | `button` `submit` `reset` | `button` | ما يفعله بالنموذج المحيط به |
| `label` | نص |  | اسم لقارئات الشاشة إذا كان أيقونة فقط |

| slot | ما يوضع فيه |
| --- | --- |
| `start` | أيقونة قبل النص |
| `end` | أيقونة بعد النص |

| event | متى يحدث |
| --- | --- |
| `click` | عند الضغط |

### segmented

اختيار واحد من خيارين إلى خمسة، كلها ظاهرة.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/segmented-dark.webp"><img src="assets/parts/segmented-light.webp" alt="" width="262"></picture>

```html
<dz-segmented value="week" label="الفترة">
  <dz-segment value="day">يوم</dz-segment>
  <dz-segment value="week">أسبوع</dz-segment>
  <dz-segment value="month">شهر</dz-segment>
</dz-segmented>
```

<details><summary>الكود نفسه في React</summary>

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

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `value` | نص |  | قيمة الخيار المحدد |
| `label` | نص |  | اسمه لقارئات الشاشة |

**`<dz-segment>`**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `value` | نص |  | قيمته |
| `disabled` | تشغيل / إيقاف | متوقف | لا يمكن اختياره |

| slot | ما يوضع فيه |
| --- | --- |
| `start` | أيقونة قبل النص |

| event | متى يحدث |
| --- | --- |
| `input` | مع كل تغيير أثناء الكتابة أو السحب |
| `change` | عند اعتماد القيمة الجديدة |

### menu

قائمة إجراءات قصيرة خلف زر.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/menu-dark.webp"><img src="assets/parts/menu-light.webp" alt="" width="304"></picture>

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

<details><summary>الكود نفسه في React</summary>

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

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `open` | تشغيل / إيقاف | متوقف | مفتوحة أو مغلقة، ومعها show() و close() |
| `label` | نص |  | اسمه لقارئات الشاشة |

**`<dz-menu-item>`**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `variant` | `default` `destructive` | `default` | destructive لما لا يمكن التراجع عنه |
| `disabled` | تشغيل / إيقاف | متوقف | لا يمكن اختياره |

| slot | ما يوضع فيه |
| --- | --- |
| `start` | أيقونة قبل النص |
| `end` | أيقونة بعد النص |

| slot | ما يوضع فيه |
| --- | --- |
| `trigger` | الزر الذي يفتحها |

| event | متى يحدث |
| --- | --- |
| `click` | على العنصر الذي اختير |

### tabs

أجزاء من صفحة واحدة، يظهر منها جزء في كل مرة. للتبويب ولوحته القيمة نفسها.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/tabs-dark.webp"><img src="assets/parts/tabs-light.webp" alt="" width="434"></picture>

```html
<dz-tabs value="overview" label="المشروع">
  <dz-tab value="overview">نظرة عامة</dz-tab>
  <dz-tab value="files">الملفات</dz-tab>
  <dz-tab-panel value="overview">الإطلاق في موعده.</dz-tab-panel>
  <dz-tab-panel value="files">12 ملفًا.</dz-tab-panel>
</dz-tabs>
```

<details><summary>الكود نفسه في React</summary>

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

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `value` | نص |  | قيمة التبويب المفتوح |
| `label` | نص |  | اسمه لقارئات الشاشة |

**`<dz-tab>`**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `value` | نص |  | تربطه بلوحته |
| `disabled` | تشغيل / إيقاف | متوقف | لا يمكن فتحه |

**`<dz-tab-panel>`**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `value` | نص |  | قيمة التبويب الخاص بها |

| event | متى يحدث |
| --- | --- |
| `change` | عند اعتماد القيمة الجديدة |

### accordion

عنوان يفتح النص الذي تحته.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/accordion-dark.webp"><img src="assets/parts/accordion-light.webp" alt="" width="434"></picture>

```html
<dz-accordion heading="هل يعمل بالعربية؟" open>
  نعم، ضع dir="rtl" في الصفحة.
</dz-accordion>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzAccordion } from 'dezuno-design-system/react';

export const Example = () => (
  <DzAccordion heading="هل يعمل بالعربية؟" open>
    نعم، ضع dir="rtl" في الصفحة.
  </DzAccordion>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `heading` | نص |  | النص الظاهر دائمًا |
| `open` | تشغيل / إيقاف | متوقف | مفتوح أو مغلق |
| `name` | نص |  | ما يحمل الاسم نفسه يغلق بعضه بعضًا |

| event | متى يحدث |
| --- | --- |
| `toggle` | عند الفتح أو الإغلاق |

### steps

موضع المستخدم في مهمة من عدة مراحل.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/steps-dark.webp"><img src="assets/parts/steps-light.webp" alt="" width="530"></picture>

```html
<dz-steps current="2" label="الطلب">
  <dz-step heading="السلة" help="ثلاثة منتجات"></dz-step>
  <dz-step heading="العنوان" help="مكان التوصيل"></dz-step>
  <dz-step heading="الدفع"></dz-step>
</dz-steps>
```

<details><summary>الكود نفسه في React</summary>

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

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `current` | رقم | `1` | المرحلة الحالية بدءًا من 1، وواحد بعد الأخيرة يعني اكتمالها كلها |
| `label` | نص |  | اسمه لقارئات الشاشة |

**`<dz-step>`**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `heading` | نص |  | اسمها |
| `help` | نص |  | سطر قصير تحتها |

### pagination

صفحات قائمة طويلة.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/pagination-dark.webp"><img src="assets/parts/pagination-light.webp" alt="" width="442"></picture>

```html
<dz-pagination page="2" pages="12"></dz-pagination>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzPagination } from 'dezuno-design-system/react';

export const Example = () => (
  <DzPagination page={2} pages={12}></DzPagination>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `page` | رقم | `1` | الصفحة المفتوحة |
| `pages` | رقم | `1` | عدد الصفحات |
| `label` | نص |  | اسمه لقارئات الشاشة |

| event | متى يحدث |
| --- | --- |
| `change` | عند اختيار صفحة أخرى، واقرأ page |

### breadcrumb

الطريق من الصفحة الرئيسية إلى هنا، والأخير هو الصفحة الحالية.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/breadcrumb-dark.webp"><img src="assets/parts/breadcrumb-light.webp" alt="" width="302"></picture>

```html
<dz-breadcrumb>
  <a href="/">الرئيسية</a>
  <a href="/projects">المشاريع</a>
  <span>إطلاق الربيع</span>
</dz-breadcrumb>
```

<details><summary>الكود نفسه في React</summary>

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

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `label` | نص |  | اسمه لقارئات الشاشة |

## النماذج

### input

سطر واحد من النص.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/input-dark.webp"><img src="assets/parts/input-light.webp" alt="" width="434"></picture>

```html
<dz-input label="البريد الإلكتروني" type="email" name="email" help="لإرسال الإيصال فقط." placeholder="salma@example.com"></dz-input>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzInput } from 'dezuno-design-system/react';

export const Example = () => (
  <DzInput label="البريد الإلكتروني" type="email" name="email" help="لإرسال الإيصال فقط." placeholder="salma@example.com"></DzInput>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `label` | نص |  | النص فوق الحقل |
| `help` | نص |  | سطر توضيح تحت الحقل |
| `error` | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| `name` | نص |  | الاسم الذي يُرسل مع النموذج |
| `required` | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| `disabled` | تشغيل / إيقاف | متوقف | غير متاح |
| `value` | نص |  | المكتوب في الحقل |
| `type` | `text` `email` `password` `search` `tel` `url` `number` | `text` | نوع المطلوب، ولوحة المفاتيح على الهاتف |
| `placeholder` | نص |  | مثال داخل الحقل الفارغ |
| `size` | `small` `medium` `large` | `medium` | الحجم |
| `readonly` | تشغيل / إيقاف | متوقف | للقراءة والنسخ فقط |
| `autocomplete` | نص |  | ما يملؤه المتصفح. اكتب off أو new-password للبيانات السرية |
| `pattern` | نص |  | قاعدة للقيمة كلها كما في HTML |
| `minlength` | رقم |  | أقل عدد من الحروف |
| `maxlength` | رقم |  | أكبر عدد من الحروف |

| slot | ما يوضع فيه |
| --- | --- |
| `start` | أيقونة قبل النص |
| `end` | أيقونة بعد النص |

| event | متى يحدث |
| --- | --- |
| `input` | مع كل تغيير أثناء الكتابة أو السحب |
| `change` | عند اعتماد القيمة الجديدة |

### otp

رمز مرسل في رسالة. يعرض جواب الخادم ولا يقرر بنفسه.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/otp-dark.webp"><img src="assets/parts/otp-light.webp" alt="" width="378"></picture>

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

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzOtp } from 'dezuno-design-system/react';

export const Example = () => (
  <DzOtp label="الرمز المرسل إلى هاتفك" name="code" length={6}></DzOtp>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `label` | نص |  | النص فوق الحقل |
| `help` | نص |  | سطر توضيح تحت الحقل |
| `error` | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| `name` | نص |  | الاسم الذي يُرسل مع النموذج |
| `required` | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| `disabled` | تشغيل / إيقاف | متوقف | غير متاح |
| `state` | `checking` `right` `wrong` |  | ما تعرفه عن الرمز |
| `message` | نص |  | يظهر تحت الحقل مع الحالة |
| `length` | رقم | `6` | عدد الأرقام |
| `value` | نص |  | الأرقام المكتوبة |

| event | متى يحدث |
| --- | --- |
| `complete` | عند كتابة آخر رقم |
| `input` | مع كل تغيير أثناء الكتابة أو السحب |
| `change` | عند اعتماد القيمة الجديدة |

### select

اختيار واحد من خيارات كثيرة.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/select-dark.webp"><img src="assets/parts/select-light.webp" alt="" width="434"></picture>

```html
<dz-select label="المدينة" name="city" placeholder="اختر مدينة">
  <dz-option value="cairo">القاهرة</dz-option>
  <dz-option value="riyadh">الرياض</dz-option>
</dz-select>
```

<details><summary>الكود نفسه في React</summary>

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

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `label` | نص |  | النص فوق الحقل |
| `help` | نص |  | سطر توضيح تحت الحقل |
| `error` | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| `name` | نص |  | الاسم الذي يُرسل مع النموذج |
| `required` | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| `disabled` | تشغيل / إيقاف | متوقف | غير متاح |
| `value` | نص |  | قيمة الخيار المحدد |
| `placeholder` | نص |  | يظهر إلى أن يختار المستخدم |
| `size` | `small` `medium` `large` | `medium` | الحجم |

**`<dz-option>`**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `value` | نص |  | قيمته |
| `disabled` | تشغيل / إيقاف | متوقف | لا يمكن اختياره |

| slot | ما يوضع فيه |
| --- | --- |
| `start` | أيقونة قبل النص |

| event | متى يحدث |
| --- | --- |
| `input` | مع كل تغيير أثناء الكتابة أو السحب |
| `change` | عند اعتماد القيمة الجديدة |

### radio

اختيار واحد من عدد قليل، مع مكان للتوضيح.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/radio-dark.webp"><img src="assets/parts/radio-light.webp" alt="" width="242"></picture>

```html
<dz-radio-group label="التوصيل" name="delivery" value="express">
  <dz-radio value="standard" help="من ثلاثة إلى خمسة أيام، مجانًا">عادي</dz-radio>
  <dz-radio value="express" help="غدًا، مقابل 6 دولارات">سريع</dz-radio>
</dz-radio-group>
```

<details><summary>الكود نفسه في React</summary>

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

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `label` | نص |  | النص فوق الحقل |
| `help` | نص |  | سطر توضيح تحت الحقل |
| `error` | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| `name` | نص |  | الاسم الذي يُرسل مع النموذج |
| `required` | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| `disabled` | تشغيل / إيقاف | متوقف | غير متاح |
| `value` | نص |  | قيمة الخيار المحدد |

**`<dz-radio>`**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `value` | نص |  | قيمته |
| `help` | نص |  | سطر تحت نصه |
| `disabled` | تشغيل / إيقاف | متوقف | لا يمكن اختياره |
| `checked` | تشغيل / إيقاف | متوقف | محدد، والمجموعة تتولى ذلك |

| event | متى يحدث |
| --- | --- |
| `input` | مع كل تغيير أثناء الكتابة أو السحب |
| `change` | عند اعتماد القيمة الجديدة |

### checkbox

نعم أو لا، أو عدة اختيارات من قائمة. نصه يُكتب بين الوسمين.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/checkbox-dark.webp"><img src="assets/parts/checkbox-light.webp" alt="" width="290"></picture>

```html
<dz-checkbox name="letter" checked>أرسلوا إليّ النشرة الشهرية</dz-checkbox>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzCheckbox } from 'dezuno-design-system/react';

export const Example = () => (
  <DzCheckbox name="letter" checked>أرسلوا إليّ النشرة الشهرية</DzCheckbox>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `checked` | تشغيل / إيقاف | متوقف | محدد أو لا |
| `indeterminate` | تشغيل / إيقاف | متوقف | بعض ما يمثله وليس كله |
| `value` | نص | `on` | ما يُرسل مع النموذج عند تحديده |
| `help` | نص |  | سطر توضيح تحت الحقل |
| `error` | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| `name` | نص |  | الاسم الذي يُرسل مع النموذج |
| `required` | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| `disabled` | تشغيل / إيقاف | متوقف | غير متاح |
| `label` | نص |  | اسمه لقارئات الشاشة |

| event | متى يحدث |
| --- | --- |
| `input` | مع كل تغيير أثناء الكتابة أو السحب |
| `change` | عند اعتماد القيمة الجديدة |

### switch

يشغّل إعدادًا أو يوقفه في الحال.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/switch-dark.webp"><img src="assets/parts/switch-light.webp" alt="" width="242"></picture>

```html
<dz-switch name="quiet" checked>ساعات الهدوء</dz-switch>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzSwitch } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSwitch name="quiet" checked>ساعات الهدوء</DzSwitch>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `checked` | تشغيل / إيقاف | متوقف | يعمل أو متوقف |
| `value` | نص | `on` | ما يُرسل مع النموذج عند تشغيله |
| `help` | نص |  | سطر توضيح تحت الحقل |
| `error` | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| `name` | نص |  | الاسم الذي يُرسل مع النموذج |
| `required` | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| `disabled` | تشغيل / إيقاف | متوقف | غير متاح |
| `label` | نص |  | اسمه لقارئات الشاشة |

| event | متى يحدث |
| --- | --- |
| `input` | مع كل تغيير أثناء الكتابة أو السحب |
| `change` | عند اعتماد القيمة الجديدة |

### slider

قيمة لا يلزم أن تكون دقيقة.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/slider-dark.webp"><img src="assets/parts/slider-light.webp" alt="" width="434"></picture>

```html
<dz-slider label="الميزانية" name="budget" value="60" unit="%" shown></dz-slider>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzSlider } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSlider label="الميزانية" name="budget" value={60} unit="%" shown></DzSlider>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `label` | نص |  | النص فوق الحقل |
| `help` | نص |  | سطر توضيح تحت الحقل |
| `error` | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| `name` | نص |  | الاسم الذي يُرسل مع النموذج |
| `required` | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| `disabled` | تشغيل / إيقاف | متوقف | غير متاح |
| `value` | رقم | `0` | القيمة الحالية |
| `min` | رقم | `0` | أصغر قيمة |
| `max` | رقم | `100` | أكبر قيمة |
| `step` | رقم | `1` | مقدار الخطوة |
| `shown` | تشغيل / إيقاف | متوقف | يكتب القيمة بجانب العنوان |
| `unit` | نص |  | تُكتب بعد الرقم |

| event | متى يحدث |
| --- | --- |
| `input` | مع كل تغيير أثناء الكتابة أو السحب |
| `change` | عند اعتماد القيمة الجديدة |

### stepper

رقم صغير، مثل الكمية.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/stepper-dark.webp"><img src="assets/parts/stepper-light.webp" alt="" width="242"></picture>

```html
<dz-stepper label="الكمية" name="count" value="2" min="1" max="9"></dz-stepper>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzStepper } from 'dezuno-design-system/react';

export const Example = () => (
  <DzStepper label="الكمية" name="count" value={2} min={1} max={9}></DzStepper>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `label` | نص |  | النص فوق الحقل |
| `help` | نص |  | سطر توضيح تحت الحقل |
| `error` | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| `name` | نص |  | الاسم الذي يُرسل مع النموذج |
| `required` | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| `disabled` | تشغيل / إيقاف | متوقف | غير متاح |
| `value` | رقم | `0` | الرقم |
| `min` | رقم | `0` | الأصغر |
| `max` | رقم | `99` | الأكبر |
| `step` | رقم | `1` | مقدار ما تضيفه الضغطة |

| event | متى يحدث |
| --- | --- |
| `input` | مع كل تغيير أثناء الكتابة أو السحب |
| `change` | عند اعتماد القيمة الجديدة |

### rating

نجوم للتقييم أو للعرض.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/rating-dark.webp"><img src="assets/parts/rating-light.webp" alt="" width="242"></picture>

```html
<dz-rating label="كيف كانت التجربة؟" name="score" value="4"></dz-rating>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzRating } from 'dezuno-design-system/react';

export const Example = () => (
  <DzRating label="كيف كانت التجربة؟" name="score" value={4}></DzRating>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `label` | نص |  | النص فوق الحقل |
| `help` | نص |  | سطر توضيح تحت الحقل |
| `error` | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| `name` | نص |  | الاسم الذي يُرسل مع النموذج |
| `required` | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| `disabled` | تشغيل / إيقاف | متوقف | غير متاح |
| `value` | رقم | `0` | عدد النجوم، ومع readonly يمكن كتابة 4.6 |
| `max` | رقم | `5` | من كم نجمة |
| `readonly` | تشغيل / إيقاف | متوقف | للعرض فقط |

| event | متى يحدث |
| --- | --- |
| `input` | مع كل تغيير أثناء الكتابة أو السحب |
| `change` | عند اعتماد القيمة الجديدة |

### textarea

عدة أسطر، ويكبر مع النص.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/textarea-dark.webp"><img src="assets/parts/textarea-light.webp" alt="" width="434"></picture>

```html
<dz-textarea label="ملاحظة لمندوب التوصيل" name="note" placeholder="الطابق الثاني، الباب الأزرق"></dz-textarea>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzTextarea } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTextarea label="ملاحظة لمندوب التوصيل" name="note" placeholder="الطابق الثاني، الباب الأزرق"></DzTextarea>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `label` | نص |  | النص فوق الحقل |
| `help` | نص |  | سطر توضيح تحت الحقل |
| `error` | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| `name` | نص |  | الاسم الذي يُرسل مع النموذج |
| `required` | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| `disabled` | تشغيل / إيقاف | متوقف | غير متاح |
| `value` | نص |  | المكتوب في الحقل |
| `placeholder` | نص |  | مثال داخل الحقل الفارغ |
| `rows` | رقم | `3` | الارتفاع في البداية بعدد الأسطر |
| `maxlength` | رقم |  | أكبر عدد من الحروف |
| `readonly` | تشغيل / إيقاف | متوقف | للقراءة والنسخ فقط |

| event | متى يحدث |
| --- | --- |
| `input` | مع كل تغيير أثناء الكتابة أو السحب |
| `change` | عند اعتماد القيمة الجديدة |

### file-drop

ملفات بالسحب أو بالاختيار. افحصها مرة أخرى على الخادم.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/file-drop-dark.webp"><img src="assets/parts/file-drop-light.webp" alt="" width="434"></picture>

```html
<dz-file-drop label="الملفات" name="files" accept=".pdf,image/*" limit="10" multiple help="ملف PDF أو صور، حتى 10 ميجابايت لكل ملف"></dz-file-drop>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzFileDrop } from 'dezuno-design-system/react';

export const Example = () => (
  <DzFileDrop label="الملفات" name="files" accept=".pdf,image/*" limit={10} multiple help="ملف PDF أو صور، حتى 10 ميجابايت لكل ملف"></DzFileDrop>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `label` | نص |  | النص فوق الحقل |
| `help` | نص |  | سطر توضيح تحت الحقل |
| `error` | نص |  | يُظهر الحقل بحالة خطأ مع هذه الجملة |
| `name` | نص |  | الاسم الذي يُرسل مع النموذج |
| `required` | تشغيل / إيقاف | متوقف | لا يُرسل النموذج قبل ملئه |
| `disabled` | تشغيل / إيقاف | متوقف | غير متاح |
| `text` | نص |  | السطر الكبير في الداخل |
| `multiple` | تشغيل / إيقاف | متوقف | أكثر من ملف |
| `accept` | نص |  | الأنواع المقبولة كما في HTML |
| `limit` | رقم | `0` | أكبر ملف بالميجابايت، و 0 يقبل أي حجم |

| event | متى يحدث |
| --- | --- |
| `change` | عند إضافة ملفات أو إزالتها |

## عرض البيانات

### stat-card

رقم واحد في لوحة المتابعة، مع تغيّره ومساره.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/stat-card-dark.webp"><img src="assets/parts/stat-card-light.webp" alt="" width="434"></picture>

```html
<dz-stat-card heading="مبيعات هذا الشهر" value="48200" was="41900" format="currency" currency="USD" text="منذ نوفمبر" values="28,31,30,36,34,41,39,48"></dz-stat-card>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzStatCard } from 'dezuno-design-system/react';

export const Example = () => (
  <DzStatCard heading="مبيعات هذا الشهر" value={48200} was={41900} format="currency" currency="USD" text="منذ نوفمبر" values="28,31,30,36,34,41,39,48"></DzStatCard>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `heading` | نص |  | ما يُحسب |
| `value` | رقم | `0` | الرقم الآن |
| `was` | رقم | `0` | الرقم السابق، وتُحسب النسبة منه |
| `format` | `number` `compact` `percent` `currency` | `number` | طريقة كتابته |
| `currency` | نص | `EGP` | ثلاثة حروف مثل EGP أو SAR |
| `good` | `up` `down` | `up` | الاتجاه الجيد، و down لما يُفضَّل أن يقل مثل الشكاوى |
| `text` | نص |  | بجانب نسبة التغيّر |
| `values` | نص |  | قيم الخط مفصولة بفواصل: 4,6,5,9 |

| slot | ما يوضع فيه |
| --- | --- |
| `icon` | أيقونة بجانب العنوان |

### card

يجمع ما ينتمي بعضه إلى بعض في مكان واحد.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/card-dark.webp"><img src="assets/parts/card-light.webp" alt="" width="434"></picture>

```html
<dz-card look="outline">
  <h3 slot="title">كوب مصنوع يدويًا</h3>
  <p slot="subtitle">24 دولارًا</p>
  <p>شُكّل وطُلي في الفسطاط.</p>
  <dz-button slot="footer" variant="accent" size="medium">أضف إلى السلة</dz-button>
</dz-card>
```

<details><summary>الكود نفسه في React</summary>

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

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `look` | `plain` `soft` `outline` | `plain` | بلا خلفية، أو بخلفية هادئة، أو بإطار |

| slot | ما يوضع فيه |
| --- | --- |
| `media` | صورة بعرض البطاقة |
| `title` | العنوان |
| `subtitle` | سطر هادئ تحته |
| `footer` | الأزرار |

### timeline

ما حدث وما يحدث الآن وما سيأتي.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/timeline-dark.webp"><img src="assets/parts/timeline-light.webp" alt="" width="434"></picture>

```html
<dz-timeline>
  <dz-timeline-item heading="تم الطلب" time="9:10"></dz-timeline-item>
  <dz-timeline-item heading="في الطريق" time="الآن" text="يصل قبل السادسة مساءً" status="current"></dz-timeline-item>
  <dz-timeline-item heading="تم التسليم" status="next"></dz-timeline-item>
</dz-timeline>
```

<details><summary>الكود نفسه في React</summary>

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

**`<dz-timeline-item>`**

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `heading` | نص |  | الحدث |
| `text` | نص |  | تفاصيل عنه |
| `time` | نص |  | الوقت كما تكتبه |
| `status` | `done` `current` `next` `problem` | `done` | حالته |

| slot | ما يوضع فيه |
| --- | --- |
| `icon` | أيقونتك بدل العلامة |

### empty-state

مكان لا شيء فيه بعد، وما يمكن فعله.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/empty-state-dark.webp"><img src="assets/parts/empty-state-light.webp" alt="" width="530"></picture>

```html
<dz-empty-state picture="inbox" heading="لا توجد طلبات بعد" text="يظهر الطلب الأول هنا.">
  <dz-button slot="actions" variant="accent" size="medium">أضف منتجًا</dz-button>
</dz-empty-state>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzButton, DzEmptyState } from 'dezuno-design-system/react';

export const Example = () => (
  <DzEmptyState picture="inbox" heading="لا توجد طلبات بعد" text="يظهر الطلب الأول هنا.">
    <DzButton slot="actions" variant="accent" size="medium">أضف منتجًا</DzButton>
  </DzEmptyState>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `picture` | `search` `inbox` `cart` `done` `none` | `search` | الرسم، ويأخذ لونك |
| `heading` | نص |  | ما الناقص |
| `text` | نص |  | السبب أو الخطوة التالية |

| slot | ما يوضع فيه |
| --- | --- |
| `actions` | زر أو زران |

### ring

جزء من كل. نصه يُكتب بين الوسمين.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/ring-dark.webp"><img src="assets/parts/ring-light.webp" alt="" width="322"></picture>

```html
<dz-ring value="72" label="هدف الشهر" size="large">72%</dz-ring>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzRing } from 'dezuno-design-system/react';

export const Example = () => (
  <DzRing value={72} label="هدف الشهر" size="large">72%</DzRing>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `value` | رقم | `0` | المقدار |
| `max` | رقم | `100` | من كم |
| `tone` | `brand` `success` `warning` `danger` `info` `quiet` | `brand` | معنى اللون |
| `size` | `small` `medium` `large` | `medium` | الحجم |
| `label` | نص |  | اسمه لقارئات الشاشة |

### number

رقم تتحرك خاناته إلى القيمة الجديدة.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/number-dark.webp"><img src="assets/parts/number-light.webp" alt="" width="242"></picture>

```html
<dz-number value="128450" format="money" currency="USD"></dz-number>

<script type="module">
  setTimeout(() => {
    document.querySelector("dz-number").value = 131200;
  }, 1000);
</script>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzNumber } from 'dezuno-design-system/react';

export const Example = () => (
  <DzNumber value={128450} format="money" currency="USD"></DzNumber>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `value` | رقم | `0` | الرقم، ومع percent يكون 12 هو 12% |
| `format` | `number` `money` `percent` `short` | `number` | طريقة كتابته بحسب لغة الصفحة |
| `currency` | نص | `EGP` | ثلاثة حروف مع money |

### avatar

شخص: صورته أو أوائل حروف اسمه.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/avatar-dark.webp"><img src="assets/parts/avatar-light.webp" alt="" width="270"></picture>

```html
<dz-avatar name="سلمى عادل" size="large" color="blue"></dz-avatar>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzAvatar } from 'dezuno-design-system/react';

export const Example = () => (
  <DzAvatar name="سلمى عادل" size="large" color="blue"></DzAvatar>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `name` | نص |  | الاسم كاملًا |
| `src` | نص |  | عنوان الصورة، ومن دونه تظهر الحروف |
| `size` | `small` `medium` `large` | `medium` | الحجم |
| `color` | `neutral` `blue` `teal` `green` `orange` `red` | `neutral` | الخلفية وراء الحروف |

### badge

حالة في كلمة واحدة.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/badge-dark.webp"><img src="assets/parts/badge-light.webp" alt="" width="453"></picture>

```html
<dz-badge variant="success">نشط</dz-badge>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzBadge } from 'dezuno-design-system/react';

export const Example = () => (
  <DzBadge variant="success">نشط</DzBadge>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `variant` | `neutral` `primary` `info` `success` `warning` `error` | `neutral` | معنى اللون |
| `look` | `light` `solid` | `light` | هادئ أو قوي |

### tag

عامل تصفية أو كلمة يمكن إزالتها.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/tag-dark.webp"><img src="assets/parts/tag-light.webp" alt="" width="345"></picture>

```html
<dz-tag removable>القاهرة</dz-tag>

<script type="module">
  document.querySelector("dz-tag").addEventListener("remove", () => {
    console.log("It was taken away");
  });
</script>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzTag } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTag removable>القاهرة</DzTag>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `removable` | تشغيل / إيقاف | متوقف | مع زر لإزالته |

| slot | ما يوضع فيه |
| --- | --- |
| `start` | أيقونة قبل النص |

| event | متى يحدث |
| --- | --- |
| `remove` | عند الإزالة، و preventDefault() يبقيه |

### skeleton

يحجز المكان أثناء التحميل.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/skeleton-dark.webp"><img src="assets/parts/skeleton-light.webp" alt="" width="434"></picture>

```html
<dz-skeleton shape="list"></dz-skeleton>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzSkeleton } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSkeleton shape="list"></DzSkeleton>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `shape` | `text` `list` `card` | `text` | شكل ما سيظهر |
| `lines` | رقم | `3` | عدد الأسطر مع text |

## الاستجابة

### message

خبر يبقى في الصفحة إلى أن ينتهي أمره.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/message-dark.webp"><img src="assets/parts/message-light.webp" alt="" width="530"></picture>

```html
<dz-message variant="warning" heading="تنتهي خطتك يوم الأحد" closable>
  جدّدها لتحتفظ بملفاتك.
  <dz-button slot="actions" size="medium" variant="secondary" look="outline">تجديد</dz-button>
</dz-message>
```

<details><summary>الكود نفسه في React</summary>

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

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `variant` | `info` `success` `warning` `error` `neutral` | `info` | نوع الخبر |
| `heading` | نص |  | الخبر في كلمات قليلة |
| `closable` | تشغيل / إيقاف | متوقف | مع زر للإغلاق |

| slot | ما يوضع فيه |
| --- | --- |
| `actions` | زر أو زران |

| event | متى يحدث |
| --- | --- |
| `close` | عند الإغلاق، و preventDefault() يبقيه |

### toast

رد قصير على ما فعله المستخدم. استدعاء واحد ولا يحتاج إلى وسم.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/toast-dark.webp"><img src="assets/parts/toast-light.webp" alt="" width="432"></picture>

```js
Dezuno.toast({
  heading: "نُسخ الرابط",
  text: "يمكن لأي عضو في الفريق فتحه.",
  variant: "success",
  action: { label: "تراجع", run: () => console.log("Undo") },
});
```

<details><summary>الكود نفسه في React</summary>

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

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `heading` | نص |  | الرد في كلمات قليلة |
| `text` | نص |  | سطر إضافي |
| `variant` | `success` `info` `warning` `error` | `success` | نوع الرد |
| `action` | object |  | { label, run }: كلمة واحدة للضغط |
| `duration` | رقم | `5000` | بالمللي ثانية، و 8000 مع action، و 0 يبقيه |

### dialog

سؤال لا بد من إجابته أولًا.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/dialog-dark.webp"><img src="assets/parts/dialog-light.webp" alt="" width="520"></picture>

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

<details><summary>الكود نفسه في React</summary>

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

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `open` | تشغيل / إيقاف | متوقف | مفتوحة أو مغلقة، ومعها show() و close() |
| `heading` | نص |  | السؤال |
| `locked` | تشغيل / إيقاف | متوقف | لا تُغلق إلا بأزرارك |

| slot | ما يوضع فيه |
| --- | --- |
| `footer` | الأزرار |

| event | متى يحدث |
| --- | --- |
| `close` | عند الإغلاق |

### progress

مدى تقدّم ما يستغرق وقتًا.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/progress-dark.webp"><img src="assets/parts/progress-light.webp" alt="" width="434"></picture>

```html
<dz-progress label="رفع الصور" value="64"></dz-progress>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzProgress } from 'dezuno-design-system/react';

export const Example = () => (
  <DzProgress label="رفع الصور" value={64}></DzProgress>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `value` | رقم | `0` | من 0 إلى 100 |
| `label` | نص |  | ما الذي يحدث |
| `indeterminate` | تشغيل / إيقاف | متوقف | المدة غير معروفة |

### tooltip

كلمات قليلة إضافية عن شيء واحد، وليست ضرورية.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/tooltip-dark.webp"><img src="assets/parts/tooltip-light.webp" alt="" width="242"></picture>

```html
<dz-tooltip text="يفتح في نافذة جديدة">
  <dz-button variant="secondary">أشِر إليّ</dz-button>
</dz-tooltip>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzButton, DzTooltip } from 'dezuno-design-system/react';

export const Example = () => (
  <DzTooltip text="يفتح في نافذة جديدة">
    <DzButton variant="secondary">أشِر إليّ</DzButton>
  </DzTooltip>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `text` | نص |  | النص |

### spinner

هناك ما يجري الآن.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/spinner-dark.webp"><img src="assets/parts/spinner-light.webp" alt="" width="242"></picture>

```html
<dz-spinner size="large" label="تحميل الطلبات"></dz-spinner>
```

<details><summary>الكود نفسه في React</summary>

```jsx
import { DzSpinner } from 'dezuno-design-system/react';

export const Example = () => (
  <DzSpinner size="large" label="تحميل الطلبات"></DzSpinner>
);
```

</details>

| الخيار | النوع | القيمة الأولى | ما يفعله |
| --- | --- | --- | --- |
| `size` | `small` `medium` `large` | `medium` | الحجم |
| `label` | نص |  | اسمه لقارئات الشاشة |
