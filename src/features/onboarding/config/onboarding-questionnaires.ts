import type { QuestionnaireOption, QuestionnaireStep } from "../types";

/**
 * Questionnaire option configuration
 */
export interface QuestionnaireOptionConfig {
  id: string;
  label: string;
  value: string;
}

/**
 * Questionnaire step configuration
 */
export interface QuestionnaireStepConfig {
  stepId: string;
  stepTitle: string;
  stepOptions: QuestionnaireOptionConfig[];
  multiple: boolean;
  isSkippable: boolean;
  hasOtherOption?: boolean;
  otherOptionPlaceholder?: string;
}

/**
 * Language-specific questionnaire configuration
 */
export interface LanguageQuestionnaireConfig {
  steps: QuestionnaireStepConfig[];
}

/**
 * Main onboarding questionnaires configuration
 * Easy to configure and modify questionnaire content
 */
export const Onboarding_Questionnaires: Record<string, LanguageQuestionnaireConfig> = {
  en: {
    steps: [
      {
        stepId: "primary_use_case",
        stepTitle: "What is your primary use case for this app?",
        stepOptions: [
          { id: "personal", label: "Personal use", value: "personal" },
          { id: "work", label: "Work productivity", value: "work" },
          { id: "entertainment", label: "Entertainment", value: "entertainment" },
          { id: "education", label: "Education & Learning", value: "education" },
          { id: "fitness", label: "Health & Fitness", value: "fitness" },
          { id: "social", label: "Social & Communication", value: "social" },
        ],
        multiple: false,
        isSkippable: true,
      },
      {
        stepId: "app_usage_frequency",
        stepTitle: "How often do you use mobile apps?",
        stepOptions: [
          { id: "multiple_daily", label: "Multiple times daily", value: "multiple_daily" },
          { id: "once_daily", label: "Once or twice daily", value: "once_daily" },
          { id: "few_weekly", label: "A few times a week", value: "few_weekly" },
          { id: "occasionally", label: "Occasionally", value: "occasionally" },
          { id: "rarely", label: "Rarely", value: "rarely" },
        ],
        multiple: false,
        isSkippable: true,
      },
      {
        stepId: "interests",
        stepTitle: "What are your main interests? (Select all that apply)",
        stepOptions: [
          { id: "technology", label: "Technology & Innovation", value: "technology" },
          { id: "business", label: "Business & Finance", value: "business" },
          { id: "lifestyle", label: "Lifestyle & Wellness", value: "lifestyle" },
          { id: "creative", label: "Creative & Arts", value: "creative" },
          { id: "sports", label: "Sports & Fitness", value: "sports" },
          { id: "travel", label: "Travel & Adventure", value: "travel" },
          { id: "gaming", label: "Gaming", value: "gaming" },
          { id: "news", label: "News & Current Events", value: "news" },
          { id: "other", label: "Other", value: "other" },
        ],
        multiple: true,
        isSkippable: true,
        hasOtherOption: true,
        otherOptionPlaceholder: "Please specify your interests...",
      },
      {
        stepId: "notification_preferences",
        stepTitle: "How would you like to receive notifications?",
        stepOptions: [
          { id: "all", label: "All notifications", value: "all" },
          { id: "important", label: "Important only", value: "important" },
          { id: "minimal", label: "Minimal notifications", value: "minimal" },
          { id: "none", label: "No notifications", value: "none" },
          { id: "other", label: "Other", value: "other" },
        ],
        multiple: false,
        isSkippable: true,
        hasOtherOption: true,
        otherOptionPlaceholder: "Please specify your notification preferences...",
      },
    ],
  },
  fr: {
    steps: [
      {
        stepId: "primary_use_case",
        stepTitle: "Quel est votre cas d'usage principal pour cette application ?",
        stepOptions: [
          { id: "personal", label: "Usage personnel", value: "personal" },
          { id: "work", label: "Productivité au travail", value: "work" },
          { id: "entertainment", label: "Divertissement", value: "entertainment" },
          { id: "education", label: "Éducation et apprentissage", value: "education" },
          { id: "fitness", label: "Santé et fitness", value: "fitness" },
          { id: "social", label: "Social et communication", value: "social" },
        ],
        multiple: false,
        isSkippable: true,
      },
      {
        stepId: "app_usage_frequency",
        stepTitle: "À quelle fréquence utilisez-vous les applications mobiles ?",
        stepOptions: [
          { id: "multiple_daily", label: "Plusieurs fois par jour", value: "multiple_daily" },
          { id: "once_daily", label: "Une ou deux fois par jour", value: "once_daily" },
          { id: "few_weekly", label: "Quelques fois par semaine", value: "few_weekly" },
          { id: "occasionally", label: "Occasionnellement", value: "occasionally" },
          { id: "rarely", label: "Rarement", value: "rarely" },
        ],
        multiple: false,
        isSkippable: true,
      },
      {
        stepId: "interests",
        stepTitle:
          "Quels sont vos principaux centres d'intérêt ? (Sélectionnez tout ce qui s'applique)",
        stepOptions: [
          { id: "technology", label: "Technologie et innovation", value: "technology" },
          { id: "business", label: "Business et finance", value: "business" },
          { id: "lifestyle", label: "Mode de vie et bien-être", value: "lifestyle" },
          { id: "creative", label: "Créatif et arts", value: "creative" },
          { id: "sports", label: "Sports et fitness", value: "sports" },
          { id: "travel", label: "Voyage et aventure", value: "travel" },
          { id: "gaming", label: "Jeux", value: "gaming" },
          { id: "news", label: "Actualités et événements", value: "news" },
          { id: "other", label: "Autre", value: "other" },
        ],
        multiple: true,
        isSkippable: true,
        hasOtherOption: true,
        otherOptionPlaceholder: "Veuillez préciser vos centres d'intérêt...",
      },
      {
        stepId: "notification_preferences",
        stepTitle: "Comment souhaitez-vous recevoir les notifications ?",
        stepOptions: [
          { id: "all", label: "Toutes les notifications", value: "all" },
          { id: "important", label: "Important seulement", value: "important" },
          { id: "minimal", label: "Notifications minimales", value: "minimal" },
          { id: "none", label: "Aucune notification", value: "none" },
          { id: "other", label: "Autre", value: "other" },
        ],
        multiple: false,
        isSkippable: true,
        hasOtherOption: true,
        otherOptionPlaceholder: "Veuillez préciser vos préférences de notification...",
      },
    ],
  },
  de: {
    steps: [
      {
        stepId: "primary_use_case",
        stepTitle: "Wofür möchten Sie diese App hauptsächlich nutzen?",
        stepOptions: [
          { id: "personal", label: "Privat", value: "personal" },
          { id: "work", label: "Arbeit und Produktivität", value: "work" },
          { id: "entertainment", label: "Unterhaltung", value: "entertainment" },
          { id: "education", label: "Bildung und Lernen", value: "education" },
          { id: "fitness", label: "Gesundheit und Fitness", value: "fitness" },
          { id: "social", label: "Soziale Netzwerke und Kommunikation", value: "social" },
        ],
        multiple: false,
        isSkippable: true,
      },
      {
        stepId: "app_usage_frequency",
        stepTitle: "Wie oft nutzen Sie mobile Apps?",
        stepOptions: [
          { id: "multiple_daily", label: "Mehrmals täglich", value: "multiple_daily" },
          { id: "once_daily", label: "Ein- bis zweimal täglich", value: "once_daily" },
          { id: "few_weekly", label: "Ein paar Mal pro Woche", value: "few_weekly" },
          { id: "occasionally", label: "Gelegentlich", value: "occasionally" },
          { id: "rarely", label: "Selten", value: "rarely" },
        ],
        multiple: false,
        isSkippable: true,
      },
      {
        stepId: "interests",
        stepTitle: "Wofür interessieren Sie sich am meisten? (Mehrfachauswahl möglich)",
        stepOptions: [
          { id: "technology", label: "Technik und Innovation", value: "technology" },
          { id: "business", label: "Wirtschaft und Finanzen", value: "business" },
          { id: "lifestyle", label: "Lifestyle und Wohlbefinden", value: "lifestyle" },
          { id: "creative", label: "Kreativität und Kunst", value: "creative" },
          { id: "sports", label: "Sport und Fitness", value: "sports" },
          { id: "travel", label: "Reisen und Abenteuer", value: "travel" },
          { id: "gaming", label: "Gaming", value: "gaming" },
          { id: "news", label: "Nachrichten und Zeitgeschehen", value: "news" },
          { id: "other", label: "Sonstiges", value: "other" },
        ],
        multiple: true,
        isSkippable: true,
        hasOtherOption: true,
        otherOptionPlaceholder: "Bitte nennen Sie Ihre Interessen ...",
      },
      {
        stepId: "notification_preferences",
        stepTitle: "Wie möchten Sie benachrichtigt werden?",
        stepOptions: [
          { id: "all", label: "Alle Benachrichtigungen", value: "all" },
          { id: "important", label: "Nur wichtige", value: "important" },
          { id: "minimal", label: "Nur das Nötigste", value: "minimal" },
          { id: "none", label: "Keine", value: "none" },
          { id: "other", label: "Sonstiges", value: "other" },
        ],
        multiple: false,
        isSkippable: true,
        hasOtherOption: true,
        otherOptionPlaceholder: "Ihre Wünsche zu Benachrichtigungen ...",
      },
    ],
  },
};

/**
 * Get questionnaire steps for a specific language
 * @param language - The language code ('en', 'fr' or 'de')
 * @returns Array of questionnaire steps for the language
 */
export const getQuestionnaireStepsByLanguage = (language: string): QuestionnaireStep[] => {
  const config = Onboarding_Questionnaires[language];
  if (!config) {
    console.warn(
      `No questionnaire configuration found for language: ${language}. Falling back to English.`
    );
    return Onboarding_Questionnaires.en.steps.map(convertConfigToStep);
  }

  return config.steps.map(convertConfigToStep);
};

/**
 * Convert configuration to QuestionnaireStep type
 * @param config - The questionnaire step configuration
 * @returns QuestionnaireStep object
 */
const convertConfigToStep = (config: QuestionnaireStepConfig): QuestionnaireStep => {
  return {
    stepId: config.stepId,
    stepTitle: config.stepTitle,
    stepOptions: config.stepOptions.map(convertOptionConfig),
    multiple: config.multiple,
    isSkippable: config.isSkippable,
    hasOtherOption: config.hasOtherOption,
    otherOptionPlaceholder: config.otherOptionPlaceholder,
  };
};

/**
 * Convert option configuration to QuestionnaireOption type
 * @param config - The option configuration
 * @returns QuestionnaireOption object
 */
const convertOptionConfig = (config: QuestionnaireOptionConfig): QuestionnaireOption => {
  return {
    id: config.id,
    label: config.label,
    value: config.value,
  };
};

/**
 * Get all available languages
 * @returns Array of available language codes
 */
export const getAvailableLanguages = (): string[] => {
  return Object.keys(Onboarding_Questionnaires);
};

/**
 * Check if a language is supported
 * @param language - The language code to check
 * @returns True if the language is supported
 */
export const isLanguageSupported = (language: string): boolean => {
  return language in Onboarding_Questionnaires;
};
