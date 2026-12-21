import en from "./locales/en.json";

/** Shape of a language file. Every language file must match src/locales/en.json. */
export type Texts = typeof en;

/**
 * Returns all site texts for the current language.
 * Only English exists for now; when Swedish is added this becomes a
 * React context that picks sv.json or en.json.
 */
export const useText = (): Texts => en;
