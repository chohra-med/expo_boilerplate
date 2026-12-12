import {
  defaultPaywallConfigByLanguage,
  getDefaultPaywallConfig,
  getPaywallConfigForVariant,
  paywallVariantsByLanguage,
} from "./paywall-config";

describe("German paywall config", () => {
  const en = defaultPaywallConfigByLanguage.en;
  const de = defaultPaywallConfigByLanguage.de;

  it("resolves a German config with German copy", () => {
    expect(getDefaultPaywallConfig("de")).toBe(de);
    expect(de.title).not.toBe(en.title);
    expect(de.ctaButtonText.trim()).not.toBe("");
  });

  it("has the same features and trust badges count as English", () => {
    expect(de.features.map((feature) => feature.id)).toEqual(en.features.map((f) => f.id));
    expect(de.trustBadges).toHaveLength(en.trustBadges.length);
  });

  it("has the same A/B variants as English", () => {
    expect(Object.keys(paywallVariantsByLanguage.de)).toEqual(
      Object.keys(paywallVariantsByLanguage.en)
    );
  });

  it.each(["control", "variant_a", "variant_b", "variant_c"])(
    "resolves variant %s in German",
    (variant) => {
      const config = getPaywallConfigForVariant(variant, "de");
      expect(config.title).toBe(
        (paywallVariantsByLanguage.de[variant].title as string) ?? de.title
      );
      expect(config.title).not.toBe(getPaywallConfigForVariant(variant, "en").title);
    }
  );

  it("falls back to English for an unknown language code", () => {
    const unknown = "xx" as unknown as "en";
    expect(getDefaultPaywallConfig(unknown)).toBe(en);
    expect(getPaywallConfigForVariant("control", unknown)).toEqual(
      getPaywallConfigForVariant("control", "en")
    );
  });
});
