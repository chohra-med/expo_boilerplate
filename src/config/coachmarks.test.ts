// `src/config/coachmarks.ts` imports the kit's `@wireai/activation/coachmarks`
// subpath, whose entry eagerly loads the native overlay stack (reanimated +
// expo-blur) — not loadable under the node test env. We're unit-testing the
// APP-owned pieces (the feature-map catalog + the `buildHomeTourSteps` seam), so
// we mock the kit boundary with a faithful `selectTourSteps` mirroring its
// documented contract. The kit's own package tests cover the real implementation.
jest.mock("@wireai/activation/coachmarks", () => ({
  selectTourSteps: <T extends { id: string }>(catalog: T[], selection?: string[]): T[] => {
    if (!selection) return catalog;
    const byId = new Map(catalog.map((step) => [step.id, step]));
    const seen = new Set<string>();
    const out: T[] = [];
    for (const id of selection) {
      if (seen.has(id)) continue;
      seen.add(id);
      const step = byId.get(id);
      if (step) out.push(step);
    }
    return out;
  },
}));

import de from "../locales/de.json";
import en from "../locales/en.json";
import fr from "../locales/fr.json";
import { buildHomeTourSteps, HOME_COACHMARKS, HOME_TOUR_ID } from "./coachmarks";

describe("HOME_COACHMARKS catalog", () => {
  it("declares a stable, unique id for every feature", () => {
    const ids = HOME_COACHMARKS.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => id.length > 0)).toBe(true);
  });

  it("gives every entry a non-empty message and an owning screen", () => {
    for (const feature of HOME_COACHMARKS) {
      expect(feature.message.length).toBeGreaterThan(0);
      expect(feature.screen.length).toBeGreaterThan(0);
    }
  });

  it("exposes the home tour id used as the gate key + analytics prefix", () => {
    expect(HOME_TOUR_ID).toBe("boilerplate_home_tour");
  });
});

describe("buildHomeTourSteps", () => {
  it("returns the full catalog in declared order when no selection is passed", () => {
    const steps = buildHomeTourSteps();
    expect(steps.map((s) => s.id)).toEqual(HOME_COACHMARKS.map((f) => f.id));
  });

  it("returns only the selected ids, in the selection order (the AI-selection seam)", () => {
    const steps = buildHomeTourSteps(["home_settings", "home_view_todos"]);
    expect(steps.map((s) => s.id)).toEqual(["home_settings", "home_view_todos"]);
  });

  it("skips selection ids that are not in the catalog", () => {
    const steps = buildHomeTourSteps(["home_settings", "does_not_exist"]);
    expect(steps.map((s) => s.id)).toEqual(["home_settings"]);
  });
});

describe("coachmark copy lives in the locale files", () => {
  const locales = { en, fr, de } as Record<string, { coachmarks?: Record<string, string> }>;

  it.each(Object.keys(locales))("%s has a non-empty string for every coachmark id", (code) => {
    for (const feature of HOME_COACHMARKS) {
      expect(locales[code].coachmarks?.[feature.id]?.trim()).toBeTruthy();
    }
  });

  it("keeps the English wording of the catalog identical to en.json", () => {
    for (const feature of HOME_COACHMARKS) {
      expect(en.coachmarks[feature.id as keyof typeof en.coachmarks]).toBe(feature.message);
    }
  });

  it.each(["fr", "de"])("keeps every %s coachmark no longer than its English twin", (code) => {
    for (const feature of HOME_COACHMARKS) {
      const text = locales[code].coachmarks?.[feature.id] ?? "";
      expect(text.length).toBeLessThanOrEqual(feature.message.length);
    }
  });

  it("renders every step message through the translator", () => {
    const t = (key: string) => `T:${key}`;
    const steps = buildHomeTourSteps(undefined, t);
    expect(steps.map((s) => s.message)).toEqual(HOME_COACHMARKS.map((f) => `T:coachmarks.${f.id}`));
  });
});
