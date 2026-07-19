/**
 * ---------------------------------------------------------------------------
 * GOOGLE FORM WIRING
 * ---------------------------------------------------------------------------
 * This app submits directly to your Google Form's response endpoint, so
 * every submission lands in the same "Responses" sheet/tab as if someone
 * filled the Google Form itself.
 *
 * You must replace the entry.XXXXXXXXX placeholders below with the real
 * field IDs from YOUR form. See README.md -> "Finding your entry IDs" for
 * the exact 2-minute steps (no coding involved).
 * ---------------------------------------------------------------------------
 */

// Your form's view URL was:
// https://docs.google.com/forms/d/e/1FAIpQLScdtvc5jnOBi_wBrDZ8MlGaENdH7bIcH350_AWpKFaUPQL8jQ/viewform
// The submit endpoint is the same ID with /formResponse instead of /viewform:
export const GOOGLE_FORM_ACTION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScPjlH4BNcjTTKh1gdl4Kz-ymkmbUT_HLmFwLMDYZABFHKwrg/formResponse";

// TODO: replace each value with the real entry ID for that question.
// (Keys on the left are just labels for readability — only the values matter.)
export const FORM_ENTRIES = {
  email: "entry.1756506052",
  fullName: "entry.1635505111",
  rollNumber: "entry.922317199",
  gender: "entry.1642479696",
  yearOfStudy: "entry.1327938556",
  whyJoin: "entry.1724508413",
  commitments: "entry.1241741570",
  contributions: "entry.1025871663",
  mobileNumber: "entry.919706591",
} as const;

export const ALLOWED_EMAIL_DOMAIN =
  process.env.NEXT_PUBLIC_ALLOWED_EMAIL_DOMAIN || "iiits.in";

export const ROLL_NUMBER_REGEX = /^S202\d{8}$/; // e.g. S20240010222
export const MOBILE_NUMBER_REGEX = /^[6-9]\d{9}$/; // 10-digit Indian mobile
