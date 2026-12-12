import * as Localization from "expo-localization";
import { resolveSupportedLanguage, type SupportedLanguage } from "./supported-languages";

/**
 * The phone language resolved to a supported language ("en" when unknown or unavailable).
 * Guarded so environments without expo-localization locales (Jest) fall back to English.
 */
export const getDeviceLanguage = (): SupportedLanguage => {
  const locales = Localization.getLocales?.();
  return resolveSupportedLanguage(locales?.[0]?.languageTag);
};
