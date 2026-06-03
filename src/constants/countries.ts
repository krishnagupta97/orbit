export const COUNTRY_OPTIONS = [
  { code: "QA", name: "Qatar" },
  { code: "UAE", name: "United Arab Emirates" },
  { code: "KSA", name: "Saudi Arabia" },
  { code: "KW", name: "Kuwait" },
  { code: "BH", name: "Bahrain" },
  { code: "OM", name: "Oman" },
  { code: "IN", name: "India" },
] as const;

export const COUNTRY_SELECT_OPTIONS = COUNTRY_OPTIONS.map((country) => ({
  value: country.code,
  label: country.name,
}));
