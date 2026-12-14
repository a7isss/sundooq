declare module 'arabic-reshaper' {
  const ArabicReshaper: {
    convertArabic: (text: string) => string;
    convertArabicBack: (text: string) => string;
  };
  export default ArabicReshaper;
  export function convertArabic(text: string): string;
  export function convertArabicBack(text: string): string;
}

declare module 'hijri-converter' {
  export function toHijri(
    gy: number,
    gm: number,
    gd: number
  ): { hy: number; hm: number; hd: number };
  export function toGregorian(
    hy: number,
    hm: number,
    hd: number
  ): { gy: number; gm: number; gd: number };
}
