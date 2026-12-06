import en from "./en";
import nl from "./nl";
import type { Locale } from "@/lib/i18n";

const dicts = { nl, en };
export const getDict = (lang: Locale) => dicts[lang];
export type { Dict } from "./en";
