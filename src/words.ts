// What the components say by themselves, in both languages.
const words = {
  close: { en: 'Close', ar: 'إغلاق' },
  loading: { en: 'Loading', ar: 'جارٍ التحميل' },
  required: { en: 'required', ar: 'مطلوب' },
  missing: { en: 'This is needed.', ar: 'هذا الحقل مطلوب.' },
  choose: { en: 'Choose one.', ar: 'اختر واحدًا.' },
  file: { en: 'Add a file.', ar: 'أضف ملفًا.' },
  email: { en: 'Write a whole address, such as name@example.com.', ar: 'اكتب عنوانًا كاملًا مثل name@example.com.' },
  url: { en: 'Write a whole address, such as https://example.com.', ar: 'اكتب رابطًا كاملًا مثل https://example.com.' },
  optional: { en: 'Optional', ar: 'اختياري' },
  up: { en: 'Up', ar: 'ارتفاع' },
  down: { en: 'Down', ar: 'انخفاض' },
  remove: { en: 'Remove', ar: 'إزالة' },
  more: { en: 'More', ar: 'المزيد' },
  previous: { en: 'Previous', ar: 'السابق' },
  next: { en: 'Next', ar: 'التالي' },
  page: { en: 'Page', ar: 'صفحة' },
  pages: { en: 'Pages', ar: 'الصفحات' },
  path: { en: 'You are here', ar: 'مكانك الحالي' },
  done: { en: 'done', ar: 'اكتمل' },
  current: { en: 'now', ar: 'الآن' },
  problem: { en: 'problem', ar: 'مشكلة' },
  drop: { en: 'Drop files here or choose them', ar: 'أفلت الملفات هنا أو اخترها' },
  unfit: { en: 'A file was left out: its kind or its size does not fit.', ar: 'تُرك ملف لأن نوعه أو حجمه غير مناسب.' },
  code: { en: 'Code', ar: 'الرمز' },
  notices: { en: 'Notices', ar: 'الإشعارات' },
} as const;

export const languageOf = (element: Element): string => {
  const own = element.closest('[lang]')?.getAttribute('lang');
  const language = own || document.documentElement.lang || 'en';
  // Browsers do not agree on the digits of plain "ar". A country, such as ar-EG, brings its own.
  return language === 'ar' ? 'ar-u-nu-latn' : language;
};

export const say = (element: Element, key: keyof typeof words): string => words[key][languageOf(element).startsWith('ar') ? 'ar' : 'en'];
