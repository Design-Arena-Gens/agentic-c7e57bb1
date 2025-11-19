import ru from "./ru";
import en from "./en";
import uz from "./uz";

export const dictionaries = {
  ru,
  en,
  uz,
} as const;

export type Locale = keyof typeof dictionaries;
export const locales: Locale[] = ["ru", "en", "uz"];
export const defaultLocale: Locale = "ru";

export type LocaleContent = (typeof dictionaries)["ru"];

export function getDictionary(locale: Locale): LocaleContent {
  return dictionaries[locale];
}
