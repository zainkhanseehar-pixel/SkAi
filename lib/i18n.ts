export const messages = {
  en: {
    appName: "SKAi",
    tagline: "Smart Knowledge & Action Intelligence",
    halalMode: "Halal Mode",
    dashboard: "Dashboard"
  },
  ur: {
    appName: "ایس کے اے آئی",
    tagline: "سمارٹ نالج اینڈ ایکشن انٹیلیجنس",
    halalMode: "حلال موڈ",
    dashboard: "ڈیش بورڈ"
  }
} as const;

export type Locale = keyof typeof messages;
