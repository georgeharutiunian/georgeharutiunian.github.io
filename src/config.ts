/**
 * Public site settings. Both IDs below are public (they end up in the page's
 * HTML anyway), so they are safe to commit. Environment variables override them:
 *
 *   NEXT_PUBLIC_FORMSPREE_ID      Formspree form ID (empty string hides the form)
 *   NEXT_PUBLIC_GOATCOUNTER_CODE  GoatCounter site code (empty string turns analytics off)
 */

const env = (value: string | undefined, fallback: string) =>
  value === undefined ? fallback : value.trim();

export const siteConfig = {
  url: "https://georgeharutiunian.github.io",
  formspreeId: env(process.env.NEXT_PUBLIC_FORMSPREE_ID, "xpprrlqy"),
  goatcounterCode: env(process.env.NEXT_PUBLIC_GOATCOUNTER_CODE, "georgeharutiunian"),
} as const;

export const formspreeEndpoint = siteConfig.formspreeId
  ? `https://formspree.io/f/${siteConfig.formspreeId}`
  : "";

export const goatcounterEndpoint = siteConfig.goatcounterCode
  ? `https://${siteConfig.goatcounterCode}.goatcounter.com/count`
  : "";
