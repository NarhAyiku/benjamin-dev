export const SECTIONS = ["work", "about", "contact"] as const;
export type Section = (typeof SECTIONS)[number];
