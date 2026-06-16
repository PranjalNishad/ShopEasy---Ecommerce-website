/** Join conditional class names. Falsy values are dropped. */
export const cn = (
  ...classes: Array<string | false | null | undefined>
): string => classes.filter(Boolean).join(" ");
