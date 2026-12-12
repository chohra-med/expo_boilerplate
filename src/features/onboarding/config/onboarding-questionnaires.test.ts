import { ONBOARDING_QUESTIONNAIRE } from "../utils/onboarding_constants";
import {
  getAvailableLanguages,
  getQuestionnaireStepsByLanguage,
  isLanguageSupported,
} from "./onboarding-questionnaires";

const shape = (steps: ReturnType<typeof getQuestionnaireStepsByLanguage>) =>
  steps.map((step) => ({
    stepId: step.stepId,
    optionValues: step.stepOptions.map((option) => option.value),
    multiple: step.multiple,
    isSkippable: step.isSkippable,
    hasOtherOption: step.hasOtherOption,
  }));

describe("German questionnaire", () => {
  it("is registered as a supported language", () => {
    expect(isLanguageSupported("de")).toBe(true);
    expect(getAvailableLanguages()).toEqual(expect.arrayContaining(["en", "fr", "de"]));
  });

  it("has the same steps and option values as English, with German text", () => {
    const en = getQuestionnaireStepsByLanguage("en");
    const de = getQuestionnaireStepsByLanguage("de");
    expect(shape(de)).toEqual(shape(en));
    expect(de[0].stepTitle).not.toBe(en[0].stepTitle);
    for (const step of de) {
      expect(step.stepTitle.trim()).not.toBe("");
      for (const option of step.stepOptions) expect(option.label.trim()).not.toBe("");
    }
  });

  it("keeps the constants questionnaire in step with the config", () => {
    expect(shape(ONBOARDING_QUESTIONNAIRE.de)).toEqual(
      shape(getQuestionnaireStepsByLanguage("de"))
    );
  });

  it("falls back to English for an unknown language code", () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => undefined);
    expect(getQuestionnaireStepsByLanguage("xx")).toEqual(getQuestionnaireStepsByLanguage("en"));
    warn.mockRestore();
  });
});
