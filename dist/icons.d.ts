import type { TemplateResult } from 'lit';
declare const paths: {
    readonly close: "M6.5 6.5l11 11M17.5 6.5l-11 11";
    readonly check: "M5.5 12.5l4.2 4.2L18.5 7.8";
    readonly minus: "M6.5 12h11";
    readonly down: "M6.5 9.5l5.5 5.5 5.5-5.5";
    readonly info: "M12 11v6M12 7.2v.1";
    readonly warning: "M12 6.5v7M12 17v.1";
    readonly upload: "M12 15.5V5M7.5 9.5L12 5l4.5 4.5M5 15v4h14v-4";
    readonly rise: "M6.5 17.5l11-11M9 6.5h8.5V15";
    readonly fall: "M6.5 6.5l11 11M9 17.5h8.5V9";
};
export type Sign = keyof typeof paths;
export declare const sign: (name: Sign) => TemplateResult;
export declare const signOf: (tone: string) => Sign;
export {};
