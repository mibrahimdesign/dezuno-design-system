// Makes COMPONENTS.md and COMPONENTS.ar.md from guide/components.js.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { components, reactNames, toArabic, toReact } from '../guide/components.js';

const words = {
  en: {
    file: 'COMPONENTS.md',
    title: 'Every component and its options',
    intro: `[العربية](COMPONENTS.ar.md) · [Back to the start](README.md)

Each part below shows what the component is for, its code, and every option it has. On the page of this project you can also press the name of a component and turn its options on by hand, while the code follows.

## How to turn on an option

An option is written on the tag. There are three kinds:

| Kind | In HTML | In React |
| --- | --- | --- |
| **on / off** | Write its name: \`<dz-button loading>\`. Leave it out to turn it off. | \`<DzButton loading>\` or \`loading={busy}\` |
| **choice** | One of the words in the table: \`size="small"\` | \`size="small"\` |
| **text, number** | \`label="City"\`, \`value="60"\` | \`label="City"\`, \`value={60}\` |

Later, from your code, every option is a property of the same name:

\`\`\`js
const button = document.querySelector('dz-button');
button.loading = true;
\`\`\`

A **slot** is a place inside a component for something of your own, such as an icon. An **event** tells your page what people did. In React an event is a prop with "on" before it: \`change\` is \`onChange\`, \`complete\` is \`onComplete\`.

\`\`\`js
document.querySelector('dz-select').addEventListener('change', (event) => {
  console.log(event.target.value);
});
\`\`\`
`,
    groups: { actions: 'Actions and ways', forms: 'Forms', data: 'Showing things', feedback: 'Answers' },
    react: 'The same in React', option: '| Option | Kind | Starts as | What it does |', slot: '| Slot | What goes there |', event: '| Event | When |',
    kinds: { yes: 'on / off', number: 'number', text: 'text', object: 'object' }, off: 'off', side: 1,
  },
  ar: {
    file: 'COMPONENTS.ar.md',
    title: 'كل المكوّنات وخياراتها',
    intro: `[العودة إلى البداية](README.ar.md) · [English](COMPONENTS.md)

يعرض كل جزء هنا فائدة المكوّن والكود الخاص به وجميع خياراته. ويمكنك أيضًا في صفحة المشروع أن تضغط على اسم أي مكوّن وتشغّل خياراته بنفسك، فيتغير الكود معك.

## كيف تشغّل أي خيار

يُكتب الخيار داخل الوسم، وهو واحد من ثلاثة أنواع:

| النوع | في HTML | في React |
| --- | --- | --- |
| **تشغيل / إيقاف** | اكتب اسمه: \`<dz-button loading>\`، واحذفه لإيقافه. | \`<DzButton loading>\` أو \`loading={busy}\` |
| **اختيار** | كلمة من الكلمات الموجودة في الجدول: \`size="small"\` | \`size="small"\` |
| **نص أو رقم** | \`label="المدينة"\` و \`value="60"\` | \`label="المدينة"\` و \`value={60}\` |

ويمكن تغيير أي خيار لاحقًا من الكود بالاسم نفسه:

\`\`\`js
const button = document.querySelector('dz-button');
button.loading = true;
\`\`\`

كل **slot** مكان داخل المكوّن تضع فيه شيئًا من عندك، مثل أيقونة. وكل **event** حدث يخبر صفحتك بما فعله المستخدم. وفي React يُكتب الحدث مسبوقًا بـ on: فيصبح \`change\` هو \`onChange\`، و \`complete\` هو \`onComplete\`.

\`\`\`js
document.querySelector('dz-select').addEventListener('change', (event) => {
  console.log(event.target.value);
});
\`\`\`
`,
    groups: { actions: 'الأفعال والتنقل', forms: 'النماذج', data: 'عرض البيانات', feedback: 'الاستجابة' },
    react: 'الكود نفسه في React', option: '| الخيار | النوع | القيمة الأولى | ما يفعله |', slot: '| slot | ما يوضع فيه |', event: '| event | متى يحدث |',
    kinds: { yes: 'تشغيل / إيقاف', number: 'رقم', text: 'نص', object: 'object' }, off: 'متوقف', side: 2,
  },
};

/** The pictures have two dots for each pixel of the page. */
const widthOf = (name) => {
  const file = join(import.meta.dirname, `../assets/parts/${name}-light.webp`);
  return existsSync(file) ? Math.round((readFileSync(file).readUInt16LE(26) & 0x3fff) / 2) : 320;
};

/** A page in Arabic reads from the right, but code does not, and a fence of code stands outside the turned part. */
const turn = (text) => text.split(/(^<details[^]*?^<\/details>$|^```[^]*?^```$)/m).map((piece, index) => {
  if (index % 2) return piece;
  const code = piece.replace(/`([^`\n]+)`/g, (_, inside) => `<code dir="ltr">${inside.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')}</code>`).trim();
  return code && `<div dir="rtl">\n\n${code}\n\n</div>`;
}).filter(Boolean).join('\n\n');

const indent = (text) => text.replace(/^/gm, '    ');

for (const [language, w] of Object.entries(words)) {
  const translate = language === 'ar' ? toArabic : (text) => text;
  const options = (list) => {
    const rows = list.map(([name, kind, start, ...text]) => {
      const choice = kind.includes('|');
      const first = start ? `\`${start}\`` : kind === 'yes' ? w.off : '';
      return `| \`${name}\` | ${choice ? kind.split('|').filter(Boolean).map((word) => `\`${word}\``).join(' ') : w.kinds[kind]} | ${first} | ${text[w.side - 1]} |`;
    });
    return `${w.option}\n| --- | --- | --- | --- |\n${rows.join('\n')}`;
  };
  const lines = (head, list) => `${head}\n| --- | --- |\n${list.map((line) => `| \`${line[0]}\` | ${line[w.side]} |`).join('\n')}`;
  const side = language === 'ar' ? turn : (text) => text;
  const picture = language === 'ar' ? 'ar-' : '';
  const part = (item) => {
    const out = [language === 'ar' ? `<h3 align="right">${item.name}</h3>` : `### ${item.name}`, item[language]];
    out.push(`${language === 'ar' ? '<p align="right">' : ''}<picture><source media="(prefers-color-scheme: dark)" srcset="assets/parts/${item.name}-${picture}dark.webp"><img src="assets/parts/${item.name}-${picture}light.webp" alt="" width="${widthOf(item.name + (picture && '-ar'))}"></picture>${language === 'ar' ? '</p>' : ''}`);
    if (item.call) out.push(`\`\`\`js\nDezuno.${translate(item.call)}\n\`\`\``, `<details><summary${language === 'ar' ? ' dir="rtl"' : ''}>${w.react}</summary>\n\n\`\`\`js\nimport { toast } from 'dezuno-design-system/react';\n\n${translate(item.call)}\n\`\`\`\n\n</details>`);
    else {
      const example = translate(item.example);
      out.push(`\`\`\`html\n${example}\n${item.script ? `\n<script type="module">\n${item.script.replace(/^(?=.)/gm, '  ')}\n</script>\n` : ''}\`\`\``);
      out.push(`<details><summary${language === 'ar' ? ' dir="rtl"' : ''}>${w.react}</summary>\n\n\`\`\`jsx\nimport { ${reactNames(example).join(', ')} } from 'dezuno-design-system/react';\n\nexport const Example = () => (\n${indent(toReact(example)).replace(/^ {4}/gm, '  ')}\n);\n\`\`\`\n\n</details>`);
    }
    if (item.options.length) out.push(options(item.options));
    for (const [tag, list, slots] of item.inside ?? []) {
      out.push(`**\`<${tag}>\`**`, options(list));
      if (slots) out.push(lines(w.slot, slots));
    }
    if (item.slots) out.push(lines(w.slot, item.slots));
    if (item.events) out.push(lines(w.event, item.events));
    return out.join('\n\n');
  };
  const groups = Object.entries(w.groups).map(([key, name]) => [name, components.filter((item) => item.group === key)]);
  const contents = groups.map(([name, items]) => `- **${name}**: ${items.map((item) => `[${item.name}](#${item.name})`).join(' · ')}`).join('\n');
  const body = groups.map(([name, items]) => `## ${name}\n\n${items.map(part).join('\n\n')}`).join('\n\n');
  const text = `# ${w.title}\n\n${w.intro}\n## ${language === 'ar' ? 'المحتويات' : 'Contents'}\n\n${contents}\n\n${body}\n`;
  writeFileSync(join(import.meta.dirname, '..', w.file), side(text));
}
