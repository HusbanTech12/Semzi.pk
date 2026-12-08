/** Canonical Semzi contact details — import from here, don't hardcode. */
export const contactInfo = {
  phoneDisplay: "0331 2130955",
  /** E.164 without + for tel:/wa.me */
  phoneE164: "923312130955",
  email: "semzipk@gmail.com",
  studio: "Formulated in Pakistan",
  /** Clean profile URLs — no tracking params */
  instagram: "https://www.instagram.com/semzi._/",
  facebook: "https://www.facebook.com/profile.php?id=61597387223818",
} as const;

export const contactLinks = {
  phone: `tel:+${contactInfo.phoneE164}`,
  email: `mailto:${contactInfo.email}`,
  whatsapp: `https://wa.me/${contactInfo.phoneE164}`,
  instagram: contactInfo.instagram,
  facebook: contactInfo.facebook,
} as const;
