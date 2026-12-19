const platform = "https://platform.dotfluence.in";

/** Set to true at launch: creator log in, sign up and the free score come back and the "launching soon" banner goes away. */
export const CREATORS_OPEN = false;

export const platformLinks = {
  creator: {
    login: platform + "/login",
    signup: platform + "/signup",
    /** The free Instagram score (public, no sign-in). */
    freeScore: (handle?: string) => platform + "/free-portfolio" + (handle ? "?handle=" + encodeURIComponent(handle) : ""),
  },
  brand: { login: platform + "/company/login", signup: platform + "/company/signup" },
  agency: { login: platform + "/agency/login", signup: platform + "/agency/signup" },
  contact: platform + "/contact",
};

export const legalLinks = [
  { label: "Terms", href: platform + "/terms" },
  { label: "Privacy", href: platform + "/privacy" },
  { label: "Refunds", href: platform + "/refunds" },
  { label: "Data deletion", href: platform + "/data-deletion" },
  { label: "Contact", href: platform + "/contact" },
];

/** Accepts "@name", "name" or an instagram.com link; returns a valid username or null. */
export function instagramUsername(raw: string) {
  const handle = raw.trim().toLowerCase()
    .replace(/^(https?:\/\/)?(www\.|m\.)?instagram\.com\//, "")
    .match(/^@?([a-z0-9._]{1,30})(?:[/?#].*)?$/)?.[1];
  return handle ?? null;
}
