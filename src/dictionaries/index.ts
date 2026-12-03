import type { Locale } from "@/config/site";
import type { Dictionary } from "./types";
import { en } from "./en";
import { ms } from "./ms";

const dictionaries: Record<Locale, Dictionary> = { en, ms };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
