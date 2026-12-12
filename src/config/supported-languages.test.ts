import { resolveSupportedLanguage, SUPPORTED_LANGUAGES } from "./supported-languages";

describe("supported languages", () => {
  it("lists English, French and German", () => {
    expect([...SUPPORTED_LANGUAGES]).toEqual(["en", "fr", "de"]);
  });

  it.each([
    ["de", "de"],
    ["de-DE", "de"],
    ["fr-FR", "fr"],
    ["en-US", "en"],
  ])("resolves %s to %s", (input, expected) => {
    expect(resolveSupportedLanguage(input)).toBe(expected);
  });

  it.each([["xx"], ["es-ES"], [""], [undefined]])("falls back to English for %p", (input) => {
    expect(resolveSupportedLanguage(input)).toBe("en");
  });
});
