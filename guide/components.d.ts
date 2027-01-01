export type Option = [name: string, kind: string, start: string, en: string, ar: string];
export type Line = [name: string, en: string, ar: string];
export interface Guide {
  name: string;
  tag?: string;
  group: 'actions' | 'forms' | 'data' | 'feedback';
  en: string;
  ar: string;
  example?: string;
  script?: string;
  call?: string;
  options: Option[];
  inside?: [tag: string, options: Option[], slots?: Line[]][];
  slots?: Line[];
  events?: Line[];
}
export const components: Guide[];
export const tagOf: (part: Guide) => string;
export const toReact: (html: string) => string;
export const reactNames: (html: string) => string[];
export const toArabic: (code: string) => string;
