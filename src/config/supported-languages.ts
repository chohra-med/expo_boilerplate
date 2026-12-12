/**
 * Single home for the languages the app ships.
 * Add a code here and TypeScript points at every record that still lacks it.
 */
export const SUPPORTED_LANGUAGES = ["en", "fr", "de"] as const;

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: SupportedLanguage = "en";

const isSupportedLanguage = (code: string): code is SupportedLanguage =>
  (SUPPORTED_LANGUAGES as readonly string[]).includes(code);

/**
 * Maps any language tag (e.g. "de-DE", "xx") to a supported language.
 * Unknown or empty input falls back to English.
 */
export const resolveSupportedLanguage = (tag?: string): SupportedLanguage => {
  const code = (tag ?? "").split("-")[0].toLowerCase();
  return isSupportedLanguage(code) ? code : DEFAULT_LANGUAGE;
};
