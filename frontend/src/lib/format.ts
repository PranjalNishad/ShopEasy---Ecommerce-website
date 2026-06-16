import { SITE } from "@/config/site";

const currencyFormatter = new Intl.NumberFormat(SITE.locale, {
  style: "currency",
  currency: SITE.currency,
});

/** Format a number as a localized currency string. */
export const formatPrice = (value: number): string =>
  currencyFormatter.format(value);

/** Format an integer with thousands separators (e.g. rating counts). */
export const formatCount = (value: number): string =>
  new Intl.NumberFormat(SITE.locale).format(value);
