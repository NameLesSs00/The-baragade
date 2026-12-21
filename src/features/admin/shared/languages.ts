export const adminContentLanguages = ["en", "fr", "ru", "pl"] as const;

export type AdminContentLanguage = (typeof adminContentLanguages)[number];

export type AdminLanguageOption = {
  label: string;
  value: AdminContentLanguage;
  displayCode: string;
  flagUrl: string;
};

export const adminLanguageOptions: AdminLanguageOption[] = [
  {
    label: "English",
    value: "en",
    displayCode: "EN",
    flagUrl: "https://flagcdn.com/gb.svg",
  },
  {
    label: "French",
    value: "fr",
    displayCode: "FR",
    flagUrl: "https://flagcdn.com/fr.svg",
  },
  {
    label: "German",
    value: "ru",
    displayCode: "DE",
    flagUrl: "https://flagcdn.com/de.svg",
  },
  {
    label: "Polish",
    value: "pl",
    displayCode: "PL",
    flagUrl: "https://flagcdn.com/pl.svg",
  },
];
