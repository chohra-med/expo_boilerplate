import { resolveColorScheme } from "./resolve-color-scheme";

describe("resolveColorScheme", () => {
  it("draws dark when the app is set to dark, whatever the phone says", () => {
    expect(resolveColorScheme("dark", "light")).toBe("dark");
    expect(resolveColorScheme("dark", "dark")).toBe("dark");
    expect(resolveColorScheme("dark", null)).toBe("dark");
  });

  it("draws light when the app is set to light, whatever the phone says", () => {
    expect(resolveColorScheme("light", "dark")).toBe("light");
    expect(resolveColorScheme("light", "light")).toBe("light");
    expect(resolveColorScheme("light", undefined)).toBe("light");
  });

  it("follows the phone when the app is set to system", () => {
    expect(resolveColorScheme("system", "dark")).toBe("dark");
    expect(resolveColorScheme("system", "light")).toBe("light");
  });

  it("falls back to light when the app is set to system and the phone reports nothing", () => {
    expect(resolveColorScheme("system", null)).toBe("light");
    expect(resolveColorScheme("system", undefined)).toBe("light");
  });
});
