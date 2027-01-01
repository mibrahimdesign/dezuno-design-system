// The guide of every component, in both languages. COMPONENTS.md, COMPONENTS.ar.md and the live options of the page are made from it.
// An option is [name, kind, start, English, Arabic]. A kind is "yes", "number", "text" or the choices with "|" between them.

const label = ['label', 'text', '', 'The words above the field', 'النص فوق الحقل'];
/** What every field of a form has. */
const field = [
  label,
  ['help', 'text', '', 'One line under the field', 'سطر توضيح تحت الحقل'],
  ['error', 'text', '', 'Shows the field as wrong, with this sentence', 'يُظهر الحقل بحالة خطأ مع هذه الجملة'],
  ['name', 'text', '', 'The name the form sends', 'الاسم الذي يُرسل مع النموذج'],
  ['required', 'yes', '', 'The form waits until it is filled', 'لا يُرسل النموذج قبل ملئه'],
  ['disabled', 'yes', '', 'Switched off', 'غير متاح'],
];
const spoken = ['label', 'text', '', 'Its name for screen readers', 'اسمه لقارئات الشاشة'];
/** The words of a check stand between its tags, so its label is only spoken. */
const check = [...field.slice(1), spoken];
const input = ['input', 'At every change, while people still type or drag', 'مع كل تغيير أثناء الكتابة أو السحب'];
const change = ['change', 'When the new value is settled', 'عند اعتماد القيمة الجديدة'];
const starting = ['start', 'An icon before the words', 'أيقونة قبل النص'];
const ending = ['end', 'An icon after the words', 'أيقونة بعد النص'];
const sizes = (start) => ['size', 'small|medium|large', start, 'How large it is', 'الحجم'];

export const components = [
  {
    name: 'button', group: 'actions', en: 'Does something on this page. To go to another page, use a link.', ar: 'ينفّذ إجراءً في الصفحة نفسها. للانتقال إلى صفحة أخرى استخدم رابطًا.',
    example: '<dz-button variant="accent" size="large">Save changes</dz-button>',
    options: [
      ['variant', 'primary|accent|secondary|destructive', 'primary', 'How important it is. "accent" wears your color', 'درجة الأهمية، و accent يأخذ لونك الأساسي'],
      ['look', 'fill|outline|subtle', 'fill', 'Full, only a line, or only words', 'ممتلئ، أو بإطار فقط، أو نص فقط'],
      sizes('large'),
      ['loading', 'yes', '', 'Busy: a turning sign, and no second press', 'مشغول: علامة دوران ولا يقبل ضغطة ثانية'],
      ['disabled', 'yes', '', 'Switched off', 'غير متاح'],
      ['block', 'yes', '', 'As wide as its place', 'بعرض المكان كله'],
      ['type', 'button|submit|reset', 'button', 'What it does to the form around it', 'ما يفعله بالنموذج المحيط به'],
      ['label', 'text', '', 'A name for screen readers, when it shows only an icon', 'اسم لقارئات الشاشة إذا كان أيقونة فقط'],
    ],
    slots: [starting, ending], events: [['click', 'Pressed', 'عند الضغط']],
  },
  {
    name: 'segmented', group: 'actions', en: 'One choice out of two to five, all in sight.', ar: 'اختيار واحد من خيارين إلى خمسة، كلها ظاهرة.',
    example: '<dz-segmented value="week" label="Period">\n  <dz-segment value="day">Day</dz-segment>\n  <dz-segment value="week">Week</dz-segment>\n  <dz-segment value="month">Month</dz-segment>\n</dz-segmented>',
    options: [['value', 'text', '', 'The value of the chosen segment', 'قيمة الخيار المحدد'], spoken],
    inside: [['dz-segment', [['value', 'text', '', 'Its value', 'قيمته'], ['disabled', 'yes', '', 'Cannot be chosen', 'لا يمكن اختياره']], [starting]]],
    events: [input, change],
  },
  {
    name: 'menu', group: 'actions', en: 'A short list of actions behind a button.', ar: 'قائمة إجراءات قصيرة خلف زر.',
    example: '<dz-menu label="Options">\n  <dz-button slot="trigger" variant="secondary">Options</dz-button>\n  <dz-menu-item id="rename">Rename</dz-menu-item>\n  <dz-menu-item variant="destructive">Delete</dz-menu-item>\n</dz-menu>',
    script: 'document.querySelector("#rename").addEventListener("click", () => {\n  console.log("Rename was chosen");\n});',
    options: [['open', 'yes', '', 'Open or closed. Also show() and close()', 'مفتوحة أو مغلقة، ومعها show() و close()'], spoken],
    inside: [['dz-menu-item', [['variant', 'default|destructive', 'default', 'For what cannot be taken back', 'destructive لما لا يمكن التراجع عنه'], ['disabled', 'yes', '', 'Cannot be chosen', 'لا يمكن اختياره']], [starting, ending]]],
    slots: [['trigger', 'The button that opens it', 'الزر الذي يفتحها']],
    events: [['click', 'On the item that was chosen', 'على العنصر الذي اختير']],
  },
  {
    name: 'tabs', group: 'actions', en: 'Parts of one page, one at a time. A tab and its panel have the same value.', ar: 'أجزاء من صفحة واحدة، يظهر منها جزء في كل مرة. للتبويب ولوحته القيمة نفسها.',
    example: '<dz-tabs value="overview" label="Project">\n  <dz-tab value="overview">Overview</dz-tab>\n  <dz-tab value="files">Files</dz-tab>\n  <dz-tab-panel value="overview">The launch is on track.</dz-tab-panel>\n  <dz-tab-panel value="files">12 files.</dz-tab-panel>\n</dz-tabs>',
    options: [['value', 'text', '', 'The value of the open tab', 'قيمة التبويب المفتوح'], spoken],
    inside: [['dz-tab', [['value', 'text', '', 'Joins it to its panel', 'تربطه بلوحته'], ['disabled', 'yes', '', 'Cannot be opened', 'لا يمكن فتحه']]], ['dz-tab-panel', [['value', 'text', '', 'The value of its tab', 'قيمة التبويب الخاص بها']]]],
    events: [change],
  },
  {
    name: 'accordion', group: 'actions', en: 'A heading that opens its text.', ar: 'عنوان يفتح النص الذي تحته.',
    example: '<dz-accordion heading="Does it work in Arabic?" open>\n  Yes. Set dir="rtl" on the page.\n</dz-accordion>',
    options: [['heading', 'text', '', 'The words that are always seen', 'النص الظاهر دائمًا'], ['open', 'yes', '', 'Open or closed', 'مفتوح أو مغلق'], ['name', 'text', '', 'Those with one name close each other', 'ما يحمل الاسم نفسه يغلق بعضه بعضًا']],
    events: [['toggle', 'Opened or closed', 'عند الفتح أو الإغلاق']],
  },
  {
    name: 'steps', group: 'actions', en: 'Where people are in a task with several parts.', ar: 'موضع المستخدم في مهمة من عدة مراحل.',
    example: '<dz-steps current="2" label="Order">\n  <dz-step heading="Cart" help="Three things"></dz-step>\n  <dz-step heading="Address" help="Where to send it"></dz-step>\n  <dz-step heading="Payment"></dz-step>\n</dz-steps>',
    options: [['current', 'number', '1', 'The open step, from 1. One more than the last: all done', 'المرحلة الحالية بدءًا من 1، وواحد بعد الأخيرة يعني اكتمالها كلها'], spoken],
    inside: [['dz-step', [['heading', 'text', '', 'Its name', 'اسمها'], ['help', 'text', '', 'A short line under it', 'سطر قصير تحتها']]]],
  },
  {
    name: 'pagination', group: 'actions', en: 'The pages of a long list.', ar: 'صفحات قائمة طويلة.',
    example: '<dz-pagination page="2" pages="12"></dz-pagination>',
    options: [['page', 'number', '1', 'The open page', 'الصفحة المفتوحة'], ['pages', 'number', '1', 'How many there are', 'عدد الصفحات'], spoken],
    events: [['change', 'Another page was chosen: read page', 'عند اختيار صفحة أخرى، واقرأ page']],
  },
  {
    name: 'breadcrumb', group: 'actions', en: 'The way from the home page to here. The last one is this page.', ar: 'الطريق من الصفحة الرئيسية إلى هنا، والأخير هو الصفحة الحالية.',
    example: '<dz-breadcrumb>\n  <a href="/">Home</a>\n  <a href="/projects">Projects</a>\n  <span>Spring launch</span>\n</dz-breadcrumb>',
    options: [spoken],
  },
  {
    name: 'input', group: 'forms', en: 'One line of text.', ar: 'سطر واحد من النص.',
    example: '<dz-input label="Email" type="email" name="email" help="For the receipt only." placeholder="salma@example.com"></dz-input>',
    options: [
      ...field,
      ['value', 'text', '', 'What is written', 'المكتوب في الحقل'],
      ['type', 'text|email|password|search|tel|url|number', 'text', 'What is asked for, and the keyboard of the phone', 'نوع المطلوب، ولوحة المفاتيح على الهاتف'],
      ['placeholder', 'text', '', 'An example in the empty field', 'مثال داخل الحقل الفارغ'],
      sizes('medium'),
      ['readonly', 'yes', '', 'Can be read and copied, not changed', 'للقراءة والنسخ فقط'],
      ['autocomplete', 'text', '', 'What the browser may fill in. Write "off" or "new-password" for secrets', 'ما يملؤه المتصفح. اكتب off أو new-password للبيانات السرية'],
      ['pattern', 'text', '', 'A rule for the whole value, as in HTML', 'قاعدة للقيمة كلها كما في HTML'],
      ['minlength', 'number', '', 'The fewest letters', 'أقل عدد من الحروف'],
      ['maxlength', 'number', '', 'The most letters', 'أكبر عدد من الحروف'],
    ],
    slots: [starting, ending], events: [input, change],
  },
  {
    name: 'otp', group: 'forms', en: 'A code from a message. It shows what your server answers, and never decides by itself.', ar: 'رمز مرسل في رسالة. يعرض جواب الخادم ولا يقرر بنفسه.',
    example: '<dz-otp label="Code from your phone" name="code" length="6"></dz-otp>',
    script: 'const field = document.querySelector("dz-otp");\nfield.addEventListener("complete", () => {\n  field.state = "checking";\n  // Ask your server here. This only shows the answer.\n  setTimeout(() => {\n    field.state = field.value === "482913" ? "right" : "wrong";\n  }, 900);\n});',
    options: [
      ...field,
      ['state', '|checking|right|wrong', '', 'What you know about the code', 'ما تعرفه عن الرمز'],
      ['message', 'text', '', 'Said under the field together with the state', 'يظهر تحت الحقل مع الحالة'],
      ['length', 'number', '6', 'How many digits', 'عدد الأرقام'],
      ['value', 'text', '', 'The digits so far', 'الأرقام المكتوبة'],
    ],
    events: [['complete', 'The last digit is in', 'عند كتابة آخر رقم'], input, change],
  },
  {
    name: 'select', group: 'forms', en: 'One choice out of many.', ar: 'اختيار واحد من خيارات كثيرة.',
    example: '<dz-select label="City" name="city" placeholder="Choose a city">\n  <dz-option value="cairo">Cairo</dz-option>\n  <dz-option value="riyadh">Riyadh</dz-option>\n</dz-select>',
    options: [...field, ['value', 'text', '', 'The value of the chosen option', 'قيمة الخيار المحدد'], ['placeholder', 'text', '', 'Shown until something is chosen', 'يظهر إلى أن يختار المستخدم'], sizes('medium')],
    inside: [['dz-option', [['value', 'text', '', 'Its value', 'قيمته'], ['disabled', 'yes', '', 'Cannot be chosen', 'لا يمكن اختياره']]]],
    slots: [starting], events: [input, change],
  },
  {
    name: 'radio', tag: 'dz-radio-group', group: 'forms', en: 'One choice out of a few, with room for an explanation.', ar: 'اختيار واحد من عدد قليل، مع مكان للتوضيح.',
    example: '<dz-radio-group label="Delivery" name="delivery" value="express">\n  <dz-radio value="standard" help="Three to five days, free">Standard</dz-radio>\n  <dz-radio value="express" help="Tomorrow, $6">Express</dz-radio>\n</dz-radio-group>',
    options: [...field, ['value', 'text', '', 'The value of the chosen radio', 'قيمة الخيار المحدد']],
    inside: [['dz-radio', [['value', 'text', '', 'Its value', 'قيمته'], ['help', 'text', '', 'A line under its words', 'سطر تحت نصه'], ['disabled', 'yes', '', 'Cannot be chosen', 'لا يمكن اختياره'], ['checked', 'yes', '', 'Chosen. The group looks after it', 'محدد، والمجموعة تتولى ذلك']]]],
    events: [input, change],
  },
  {
    name: 'checkbox', group: 'forms', en: 'Yes or no, or several out of a list. Its words go between the tags.', ar: 'نعم أو لا، أو عدة اختيارات من قائمة. نصه يُكتب بين الوسمين.',
    example: '<dz-checkbox name="letter" checked>Send me the monthly letter</dz-checkbox>',
    options: [['checked', 'yes', '', 'On or off', 'محدد أو لا'], ['indeterminate', 'yes', '', 'Some of what it stands for, not all', 'بعض ما يمثله وليس كله'], ['value', 'text', 'on', 'What the form sends when it is on', 'ما يُرسل مع النموذج عند تحديده'], ...check],
    events: [input, change],
  },
  {
    name: 'switch', group: 'forms', en: 'Turns a setting on or off at once.', ar: 'يشغّل إعدادًا أو يوقفه في الحال.',
    example: '<dz-switch name="quiet" checked>Quiet hours</dz-switch>',
    options: [['checked', 'yes', '', 'On or off', 'يعمل أو متوقف'], ['value', 'text', 'on', 'What the form sends when it is on', 'ما يُرسل مع النموذج عند تشغيله'], ...check],
    events: [input, change],
  },
  {
    name: 'slider', group: 'forms', en: 'A value that need not be exact.', ar: 'قيمة لا يلزم أن تكون دقيقة.',
    example: '<dz-slider label="Budget" name="budget" value="60" unit="%" shown></dz-slider>',
    options: [...field, ['value', 'number', '0', 'Where it stands', 'القيمة الحالية'], ['min', 'number', '0', 'The smallest value', 'أصغر قيمة'], ['max', 'number', '100', 'The largest value', 'أكبر قيمة'], ['step', 'number', '1', 'How far one step goes', 'مقدار الخطوة'], ['shown', 'yes', '', 'Writes the value beside the label', 'يكتب القيمة بجانب العنوان'], ['unit', 'text', '', 'Written after the number', 'تُكتب بعد الرقم']],
    events: [input, change],
  },
  {
    name: 'stepper', group: 'forms', en: 'A small number, such as how many.', ar: 'رقم صغير، مثل الكمية.',
    example: '<dz-stepper label="Quantity" name="count" value="2" min="1" max="9"></dz-stepper>',
    options: [...field, ['value', 'number', '0', 'The number', 'الرقم'], ['min', 'number', '0', 'The smallest', 'الأصغر'], ['max', 'number', '99', 'The largest', 'الأكبر'], ['step', 'number', '1', 'How much one press adds', 'مقدار ما تضيفه الضغطة']],
    events: [input, change],
  },
  {
    name: 'rating', group: 'forms', en: 'Stars, to give or to read.', ar: 'نجوم للتقييم أو للعرض.',
    example: '<dz-rating label="How was it?" name="score" value="4"></dz-rating>',
    options: [...field, ['value', 'number', '0', 'How many stars. With readonly also 4.6', 'عدد النجوم، ومع readonly يمكن كتابة 4.6'], ['max', 'number', '5', 'Out of how many', 'من كم نجمة'], ['readonly', 'yes', '', 'Only shows the score', 'للعرض فقط']],
    events: [input, change],
  },
  {
    name: 'textarea', group: 'forms', en: 'Several lines. It grows with the text.', ar: 'عدة أسطر، ويكبر مع النص.',
    example: '<dz-textarea label="A note for the courier" name="note" placeholder="Second floor, blue door"></dz-textarea>',
    options: [...field, ['value', 'text', '', 'What is written', 'المكتوب في الحقل'], ['placeholder', 'text', '', 'An example in the empty field', 'مثال داخل الحقل الفارغ'], ['rows', 'number', '3', 'The height at the start, in lines', 'الارتفاع في البداية بعدد الأسطر'], ['maxlength', 'number', '', 'The most letters', 'أكبر عدد من الحروف'], ['readonly', 'yes', '', 'Can be read and copied, not changed', 'للقراءة والنسخ فقط']],
    events: [input, change],
  },
  {
    name: 'file-drop', group: 'forms', en: 'Files by dragging or choosing. Check them again on your server.', ar: 'ملفات بالسحب أو بالاختيار. افحصها مرة أخرى على الخادم.',
    example: '<dz-file-drop label="Files" name="files" accept=".pdf,image/*" limit="10" multiple help="PDF or pictures, up to 10 MB each"></dz-file-drop>',
    options: [...field, ['text', 'text', '', 'The large line inside', 'السطر الكبير في الداخل'], ['multiple', 'yes', '', 'More than one file', 'أكثر من ملف'], ['accept', 'text', '', 'The kinds that fit, as in HTML', 'الأنواع المقبولة كما في HTML'], ['limit', 'number', '0', 'The largest file in MB. 0 takes any size', 'أكبر ملف بالميجابايت، و 0 يقبل أي حجم']],
    events: [['change', 'Files were added or taken away', 'عند إضافة ملفات أو إزالتها']],
  },
  {
    name: 'stat-card', group: 'data', en: 'One number of a dashboard, with its change and its way there.', ar: 'رقم واحد في لوحة المتابعة، مع تغيّره ومساره.',
    example: '<dz-stat-card heading="Sales this month" value="48200" was="41900" format="currency" currency="USD" text="since November" values="28,31,30,36,34,41,39,48"></dz-stat-card>',
    options: [
      ['heading', 'text', '', 'What is counted', 'ما يُحسب'], ['value', 'number', '0', 'The number now', 'الرقم الآن'], ['was', 'number', '0', 'The number before. The percent is worked out', 'الرقم السابق، وتُحسب النسبة منه'],
      ['format', 'number|compact|percent|currency', 'number', 'How it is written', 'طريقة كتابته'], ['currency', 'text', 'EGP', 'Three letters, such as EGP or SAR', 'ثلاثة حروف مثل EGP أو SAR'],
      ['good', 'up|down', 'up', 'What is good news. "down" for complaints', 'الاتجاه الجيد، و down لما يُفضَّل أن يقل مثل الشكاوى'], ['text', 'text', '', 'Beside the change', 'بجانب نسبة التغيّر'], ['values', 'text', '', 'The line, with commas: 4,6,5,9', 'قيم الخط مفصولة بفواصل: 4,6,5,9'],
    ],
    slots: [['icon', 'An icon beside the heading', 'أيقونة بجانب العنوان']],
  },
  {
    name: 'card', group: 'data', en: 'Keeps what belongs together in one place.', ar: 'يجمع ما ينتمي بعضه إلى بعض في مكان واحد.',
    example: '<dz-card look="outline">\n  <h3 slot="title">Handmade cup</h3>\n  <p slot="subtitle">$24</p>\n  <p>Thrown and glazed in Fustat.</p>\n  <dz-button slot="footer" variant="accent" size="medium">Add to cart</dz-button>\n</dz-card>',
    options: [['look', 'plain|soft|outline', 'plain', 'No ground, a soft ground, or a line', 'بلا خلفية، أو بخلفية هادئة، أو بإطار']],
    slots: [['media', 'A picture over the whole width', 'صورة بعرض البطاقة'], ['title', 'The heading', 'العنوان'], ['subtitle', 'A quiet line under it', 'سطر هادئ تحته'], ['footer', 'The buttons', 'الأزرار']],
  },
  {
    name: 'timeline', group: 'data', en: 'What happened, what is going on and what comes next.', ar: 'ما حدث وما يحدث الآن وما سيأتي.',
    example: '<dz-timeline>\n  <dz-timeline-item heading="Order placed" time="9:10"></dz-timeline-item>\n  <dz-timeline-item heading="On its way" time="Now" text="Arrives by 6 PM" status="current"></dz-timeline-item>\n  <dz-timeline-item heading="Delivered" status="next"></dz-timeline-item>\n</dz-timeline>',
    options: [],
    inside: [['dz-timeline-item', [['heading', 'text', '', 'What it is', 'الحدث'], ['text', 'text', '', 'More about it', 'تفاصيل عنه'], ['time', 'text', '', 'When, in your words', 'الوقت كما تكتبه'], ['status', 'done|current|next|problem', 'done', 'How far it is', 'حالته']], [['icon', 'Your own sign in place of ours', 'أيقونتك بدل العلامة']]]],
  },
  {
    name: 'empty-state', group: 'data', en: 'A place that has nothing in it yet, and what to do about it.', ar: 'مكان لا شيء فيه بعد، وما يمكن فعله.',
    example: '<dz-empty-state picture="inbox" heading="No orders yet" text="The first one shows up here.">\n  <dz-button slot="actions" variant="accent" size="medium">Add a product</dz-button>\n</dz-empty-state>',
    options: [['picture', 'search|inbox|cart|done|none', 'search', 'The drawing. It wears your color', 'الرسم، ويأخذ لونك'], ['heading', 'text', '', 'What is missing', 'ما الناقص'], ['text', 'text', '', 'Why, or what comes next', 'السبب أو الخطوة التالية']],
    slots: [['actions', 'One or two buttons', 'زر أو زران']],
  },
  {
    name: 'ring', group: 'data', en: 'A share of a whole. Its words go between the tags.', ar: 'جزء من كل. نصه يُكتب بين الوسمين.',
    example: '<dz-ring value="72" label="Goal of the month" size="large">72%</dz-ring>',
    options: [['value', 'number', '0', 'How much', 'المقدار'], ['max', 'number', '100', 'Out of how much', 'من كم'], ['tone', 'brand|success|warning|danger|info|quiet', 'brand', 'What the color says', 'معنى اللون'], sizes('medium'), spoken],
  },
  {
    name: 'number', group: 'data', en: 'A number whose digits roll to the new value.', ar: 'رقم تتحرك خاناته إلى القيمة الجديدة.',
    example: '<dz-number value="128450" format="money" currency="USD"></dz-number>',
    script: 'setTimeout(() => {\n  document.querySelector("dz-number").value = 131200;\n}, 1000);',
    options: [['value', 'number', '0', 'The number. For percent, 12 is 12%', 'الرقم، ومع percent يكون 12 هو 12%'], ['format', 'number|money|percent|short', 'number', 'How it is written, by the language of the page', 'طريقة كتابته بحسب لغة الصفحة'], ['currency', 'text', 'EGP', 'Three letters, for money', 'ثلاثة حروف مع money']],
  },
  {
    name: 'avatar', group: 'data', en: 'A person: a picture, or the first letters of the name.', ar: 'شخص: صورته أو أوائل حروف اسمه.',
    example: '<dz-avatar name="Salma Adel" size="large" color="blue"></dz-avatar>',
    options: [['name', 'text', '', 'The whole name', 'الاسم كاملًا'], ['src', 'text', '', 'The address of the picture. Without it the letters show', 'عنوان الصورة، ومن دونه تظهر الحروف'], sizes('medium'), ['color', 'neutral|blue|teal|green|orange|red', 'neutral', 'The ground behind the letters', 'الخلفية وراء الحروف']],
  },
  {
    name: 'badge', group: 'data', en: 'A state in one word.', ar: 'حالة في كلمة واحدة.',
    example: '<dz-badge variant="success">Active</dz-badge>',
    options: [['variant', 'neutral|primary|info|success|warning|error', 'neutral', 'What the color says', 'معنى اللون'], ['look', 'light|solid', 'light', 'Quiet or strong', 'هادئ أو قوي']],
  },
  {
    name: 'tag', group: 'data', en: 'A filter or a word that can be taken away.', ar: 'عامل تصفية أو كلمة يمكن إزالتها.',
    example: '<dz-tag removable>Cairo</dz-tag>',
    script: 'document.querySelector("dz-tag").addEventListener("remove", () => {\n  console.log("It was taken away");\n});',
    options: [['removable', 'yes', '', 'With a button that takes it away', 'مع زر لإزالته']],
    slots: [starting], events: [['remove', 'Taken away. preventDefault() keeps it', 'عند الإزالة، و preventDefault() يبقيه']],
  },
  {
    name: 'skeleton', group: 'data', en: 'Holds the place while something loads.', ar: 'يحجز المكان أثناء التحميل.',
    example: '<dz-skeleton shape="list"></dz-skeleton>',
    options: [['shape', 'text|list|card', 'text', 'What is on its way', 'شكل ما سيظهر'], ['lines', 'number', '3', 'How many lines, for text', 'عدد الأسطر مع text']],
  },
  {
    name: 'message', group: 'feedback', en: 'News that stays on the page until it is settled.', ar: 'خبر يبقى في الصفحة إلى أن ينتهي أمره.',
    example: '<dz-message variant="warning" heading="Your plan ends on Sunday" closable>\n  Renew it to keep your files.\n  <dz-button slot="actions" size="medium" variant="secondary" look="outline">Renew</dz-button>\n</dz-message>',
    options: [['variant', 'info|success|warning|error|neutral', 'info', 'What kind of news', 'نوع الخبر'], ['heading', 'text', '', 'The news in a few words', 'الخبر في كلمات قليلة'], ['closable', 'yes', '', 'With a button that closes it', 'مع زر للإغلاق']],
    slots: [['actions', 'One or two buttons', 'زر أو زران']], events: [['close', 'Closed. preventDefault() keeps it', 'عند الإغلاق، و preventDefault() يبقيه']],
  },
  {
    name: 'toast', tag: 'dz-toaster', group: 'feedback', en: 'A short answer to what people just did. One call, no tag needed.', ar: 'رد قصير على ما فعله المستخدم. استدعاء واحد ولا يحتاج إلى وسم.',
    call: 'toast({\n  heading: "Link copied",\n  text: "Anyone on the team can open it.",\n  variant: "success",\n  action: { label: "Undo", run: () => console.log("Undo") },\n});',
    options: [['heading', 'text', '', 'The answer in a few words', 'الرد في كلمات قليلة'], ['text', 'text', '', 'One more line', 'سطر إضافي'], ['variant', 'success|info|warning|error', 'success', 'What kind of answer', 'نوع الرد'], ['action', 'object', '', '{ label, run }: one word to press', '{ label, run }: كلمة واحدة للضغط'], ['duration', 'number', '5000', 'Milliseconds, 8000 with an action. 0 keeps it', 'بالمللي ثانية، و 8000 مع action، و 0 يبقيه']],
  },
  {
    name: 'dialog', group: 'feedback', en: 'A question that has to be answered first.', ar: 'سؤال لا بد من إجابته أولًا.',
    example: '<dz-dialog heading="Delete this project?">\n  You can bring it back within 30 days.\n  <dz-button slot="footer" variant="secondary">Keep it</dz-button>\n  <dz-button slot="footer" variant="destructive">Delete</dz-button>\n</dz-dialog>',
    script: 'const dialog = document.querySelector("dz-dialog");\ndialog.show();\nfor (const button of dialog.querySelectorAll("dz-button")) {\n  button.addEventListener("click", () => dialog.close());\n}',
    options: [['open', 'yes', '', 'Open or closed. Also show() and close()', 'مفتوحة أو مغلقة، ومعها show() و close()'], ['heading', 'text', '', 'The question', 'السؤال'], ['locked', 'yes', '', 'Only your buttons close it', 'لا تُغلق إلا بأزرارك']],
    slots: [['footer', 'The buttons', 'الأزرار']], events: [['close', 'It was closed', 'عند الإغلاق']],
  },
  {
    name: 'progress', group: 'feedback', en: 'How far something is that takes a while.', ar: 'مدى تقدّم ما يستغرق وقتًا.',
    example: '<dz-progress label="Uploading the photos" value="64"></dz-progress>',
    options: [['value', 'number', '0', 'From 0 to 100', 'من 0 إلى 100'], ['label', 'text', '', 'What is going on', 'ما الذي يحدث'], ['indeterminate', 'yes', '', 'Nobody knows how long it takes', 'المدة غير معروفة']],
  },
  {
    name: 'tooltip', group: 'feedback', en: 'A few more words about one thing. Nothing people must read.', ar: 'كلمات قليلة إضافية عن شيء واحد، وليست ضرورية.',
    example: '<dz-tooltip text="Opens in a new window">\n  <dz-button variant="secondary">Point at me</dz-button>\n</dz-tooltip>',
    options: [['text', 'text', '', 'The words', 'النص']],
  },
  {
    name: 'spinner', group: 'feedback', en: 'Something is going on.', ar: 'هناك ما يجري الآن.',
    example: '<dz-spinner size="large" label="Fetching the orders"></dz-spinner>',
    options: [sizes('medium'), spoken],
  },
];

export const tagOf = (part) => part.tag ?? `dz-${part.name}`;

const kinds = new Map();
for (const part of components) {
  kinds.set(tagOf(part), new Map(part.options.map(([name, kind]) => [name, kind])));
  for (const [tag, options] of part.inside ?? []) kinds.set(tag, new Map(options.map(([name, kind]) => [name, kind])));
}

const nameOf = (tag) => tag.replace(/(^|-)(\w)/g, (_, __, letter) => letter.toUpperCase());

/** The same example for React: the options are props, and numbers are numbers. */
export const toReact = (html) =>
  html.replace(/<(\/?)(dz-[\w-]+)([^>]*)>/g, (_, end, tag, rest) => {
    const props = rest.replace(/([\w-]+)="([^"]*)"/g, (whole, name, value) => (kinds.get(tag)?.get(name) === 'number' ? `${name}={${value}}` : whole));
    return `<${end}${nameOf(tag)}${props}>`;
  });

/** Which React components an example needs. */
export const reactNames = (html) => [...new Set([...html.matchAll(/<(dz-[\w-]+)/g)].map(([, tag]) => nameOf(tag)))].sort();

/** The words of the examples, for the Arabic guide. */
const arabic = {
  'Save changes': 'حفظ التغييرات', Period: 'الفترة', Day: 'يوم', Week: 'أسبوع', Month: 'شهر', Options: 'خيارات', Rename: 'إعادة التسمية', Delete: 'حذف', Project: 'المشروع', Overview: 'نظرة عامة', Files: 'الملفات',
  'The launch is on track.': 'الإطلاق في موعده.', '12 files.': '12 ملفًا.', 'Does it work in Arabic?': 'هل يعمل بالعربية؟', 'Yes. Set dir="rtl" on the page.': 'نعم، ضع dir="rtl" في الصفحة.', Order: 'الطلب', Cart: 'السلة', 'Three things': 'ثلاثة منتجات',
  Address: 'العنوان', 'Where to send it': 'مكان التوصيل', Payment: 'الدفع', Home: 'الرئيسية', Projects: 'المشاريع', 'Spring launch': 'إطلاق الربيع', Email: 'البريد الإلكتروني', 'For the receipt only.': 'لإرسال الإيصال فقط.', 'Code from your phone': 'الرمز المرسل إلى هاتفك',
  City: 'المدينة', 'Choose a city': 'اختر مدينة', Cairo: 'القاهرة', Riyadh: 'الرياض', Delivery: 'التوصيل', 'Three to five days, free': 'من ثلاثة إلى خمسة أيام، مجانًا', Standard: 'عادي', 'Tomorrow, $6': 'غدًا، مقابل 6 دولارات', Express: 'سريع',
  'Send me the monthly letter': 'أرسلوا إليّ النشرة الشهرية', 'Quiet hours': 'ساعات الهدوء', Budget: 'الميزانية', Quantity: 'الكمية', 'How was it?': 'كيف كانت التجربة؟', 'A note for the courier': 'ملاحظة لمندوب التوصيل', 'Second floor, blue door': 'الطابق الثاني، الباب الأزرق',
  'PDF or pictures, up to 10 MB each': 'ملف PDF أو صور، حتى 10 ميجابايت لكل ملف', 'Sales this month': 'مبيعات هذا الشهر', 'since November': 'منذ نوفمبر', 'Handmade cup': 'كوب مصنوع يدويًا', $24: '24 دولارًا', 'Thrown and glazed in Fustat.': 'شُكّل وطُلي في الفسطاط.', 'Add to cart': 'أضف إلى السلة',
  'Order placed': 'تم الطلب', 'On its way': 'في الطريق', Now: 'الآن', 'Arrives by 6 PM': 'يصل قبل السادسة مساءً', Delivered: 'تم التسليم', 'No orders yet': 'لا توجد طلبات بعد', 'The first one shows up here.': 'يظهر الطلب الأول هنا.', 'Add a product': 'أضف منتجًا', 'Goal of the month': 'هدف الشهر',
  'Salma Adel': 'سلمى عادل', Active: 'نشط', 'Your plan ends on Sunday': 'تنتهي خطتك يوم الأحد', 'Renew it to keep your files.': 'جدّدها لتحتفظ بملفاتك.', Renew: 'تجديد', 'Link copied': 'نُسخ الرابط', 'Anyone on the team can open it.': 'يمكن لأي عضو في الفريق فتحه.', Undo: 'تراجع',
  'Delete this project?': 'هل تريد حذف هذا المشروع؟', 'You can bring it back within 30 days.': 'يمكنك استعادته خلال 30 يومًا.', 'Keep it': 'إبقاء', 'Uploading the photos': 'رفع الصور', 'Opens in a new window': 'يفتح في نافذة جديدة', 'Point at me': 'أشِر إليّ', 'Fetching the orders': 'تحميل الطلبات',
};

/** An example in Arabic: only its words change, never a name or a value. */
export const toArabic = (code) =>
  code.replace(/(>\s*)([^<>]+?)(\s*<)/g, (_, before, text, after) => before + (arabic[text] ?? text) + after)
    .replace(/((?:label|heading|help|text|placeholder|time|name|run: [^"]*|): ?|(?:label|heading|help|text|placeholder|time|name)=)"([^"]*)"/g, (_, before, text) => `${before}"${arabic[text] ?? text}"`);
