declare const words: {
    readonly close: {
        readonly en: "Close";
        readonly ar: "إغلاق";
    };
    readonly loading: {
        readonly en: "Loading";
        readonly ar: "جارٍ التحميل";
    };
    readonly required: {
        readonly en: "required";
        readonly ar: "مطلوب";
    };
    readonly missing: {
        readonly en: "This is needed.";
        readonly ar: "هذا الحقل مطلوب.";
    };
    readonly choose: {
        readonly en: "Choose one.";
        readonly ar: "اختر واحدًا.";
    };
    readonly file: {
        readonly en: "Add a file.";
        readonly ar: "أضف ملفًا.";
    };
    readonly email: {
        readonly en: "Write a whole address, such as name@example.com.";
        readonly ar: "اكتب عنوانًا كاملًا مثل name@example.com.";
    };
    readonly url: {
        readonly en: "Write a whole address, such as https://example.com.";
        readonly ar: "اكتب رابطًا كاملًا مثل https://example.com.";
    };
    readonly optional: {
        readonly en: "Optional";
        readonly ar: "اختياري";
    };
    readonly up: {
        readonly en: "Up";
        readonly ar: "ارتفاع";
    };
    readonly down: {
        readonly en: "Down";
        readonly ar: "انخفاض";
    };
    readonly remove: {
        readonly en: "Remove";
        readonly ar: "إزالة";
    };
    readonly more: {
        readonly en: "More";
        readonly ar: "المزيد";
    };
    readonly previous: {
        readonly en: "Previous";
        readonly ar: "السابق";
    };
    readonly next: {
        readonly en: "Next";
        readonly ar: "التالي";
    };
    readonly page: {
        readonly en: "Page";
        readonly ar: "صفحة";
    };
    readonly pages: {
        readonly en: "Pages";
        readonly ar: "الصفحات";
    };
    readonly path: {
        readonly en: "You are here";
        readonly ar: "مكانك الحالي";
    };
    readonly done: {
        readonly en: "done";
        readonly ar: "اكتمل";
    };
    readonly current: {
        readonly en: "now";
        readonly ar: "الآن";
    };
    readonly problem: {
        readonly en: "problem";
        readonly ar: "مشكلة";
    };
    readonly drop: {
        readonly en: "Drop files here or choose them";
        readonly ar: "أفلت الملفات هنا أو اخترها";
    };
    readonly unfit: {
        readonly en: "A file was left out: its kind or its size does not fit.";
        readonly ar: "تُرك ملف لأن نوعه أو حجمه غير مناسب.";
    };
    readonly code: {
        readonly en: "Code";
        readonly ar: "الرمز";
    };
    readonly notices: {
        readonly en: "Notices";
        readonly ar: "الإشعارات";
    };
};
export declare const languageOf: (element: Element) => string;
export declare const say: (element: Element, key: keyof typeof words) => string;
export {};
