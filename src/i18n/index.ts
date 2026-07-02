import { useSim, type Lang } from '../state/store';

/** A localised string. Content is colocated: every user-facing string is an L. */
export interface L {
  fr: string;
  en: string;
}

export const useLang = (): Lang => useSim((s) => s.lang);

/** Hook returning the translator: tr(L) → string in the active language. */
export function useTr() {
  const lang = useLang();
  return (l: L) => l[lang];
}

export const fmt = (n: number, digits = 0) =>
  n.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
