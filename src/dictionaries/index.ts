import type { Locale } from "@/config/site";
import type { Dictionary } from "./types";
import { en } from "./en";
import { ms } from "./ms";
import { pagesEn } from "./pages-en";
import { pagesMs } from "./pages-ms";
import { moreEn } from "./more-en";
import { moreMs } from "./more-ms";

const dictionaries: Record<Locale, Dictionary> = {
  en: { ...en, ...pagesEn, ...moreEn },
  ms: { ...ms, ...pagesMs, ...moreMs },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
