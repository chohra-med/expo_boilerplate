type Locales = { languageTag: string }[] | undefined;

const load = (getLocales?: () => Locales) => {
  jest.resetModules();
  jest.doMock("expo-localization", () => ({ getLocales }));
  return {
    device: require("./device-language") as typeof import("./device-language"),
    app: require("#root/store/app.slice") as typeof import("#root/store/app.slice"),
    onboarding:
      require("#root/features/onboarding/store/onboarding-slice") as typeof import("#root/features/onboarding/store/onboarding-slice"),
  };
};

describe("initial language follows the phone", () => {
  it("is German on a German phone, in i18n and in both slices", () => {
    const { device, app, onboarding } = load(() => [{ languageTag: "de-DE" }]);
    expect(device.getDeviceLanguage()).toBe("de");
    expect(app.appReducer(undefined, { type: "init" }).language).toBe("de");
    expect(onboarding.onboardingReducer(undefined, { type: "init" }).currentLanguage).toBe("de");
  });

  it("falls back to en for an unsupported phone language", () => {
    const { device } = load(() => [{ languageTag: "es-ES" }]);
    expect(device.getDeviceLanguage()).toBe("en");
  });

  it("falls back to en when locales are unavailable", () => {
    const missing = load(undefined);
    expect(missing.device.getDeviceLanguage()).toBe("en");
    expect(missing.app.appReducer(undefined, { type: "init" }).language).toBe("en");
    const empty = load(() => []);
    expect(empty.device.getDeviceLanguage()).toBe("en");
  });
});
