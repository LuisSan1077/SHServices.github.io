export const PHONE_DISPLAY = "(754) 207-1325";
export const PHONE_HREF = "tel:+17542071325";
export const EMAIL = "Lsanchez@shsafetysolutions.com";

const TEMPLATE = [
  "Hello S&H Safety Solutions,",
  "",
  "Company:",
  "Location:",
  "What we need help with:",
  "Best phone number:",
  "",
  "Thank you,",
].join("\n");

// Prefilled email so a visitor only has to fill in the blanks.
export const mailto = (topic = "Consultation request") =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`${topic} · S&H Safety Solutions`)}&body=${encodeURIComponent(TEMPLATE)}`;
