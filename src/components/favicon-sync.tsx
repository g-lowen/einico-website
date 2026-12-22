import { useColorScheme } from "@mui/material";
import { useEffect } from "react";
import { BRAND_YELLOW, BRAND_YELLOW_ON_LIGHT } from "./brand-name";

const faviconUrl = (color: string) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><path fill="${color}" transform="translate(4.7 0)" d="M0 60L0 0L49.69 0L49.69 12.81L18.58 12.81L18.58 22.35L47.44 22.35L47.44 34.58L18.58 34.58L18.58 46.41L50.59 46.41L50.59 60L0 60Z"/></svg>`
  );

/**
 * Gives the favicon the same yellow as the logo. public/favicon.svg follows
 * the operating system's color scheme, but the site has its own light/dark
 * setting, so this switches the favicon whenever the site's scheme changes.
 */
export const FaviconSync = () => {
  const { mode, systemMode } = useColorScheme();
  const scheme = mode === "system" ? systemMode : mode;

  useEffect(() => {
    if (!scheme) return;
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (link) {
      link.href = faviconUrl(scheme === "dark" ? BRAND_YELLOW : BRAND_YELLOW_ON_LIGHT);
    }
  }, [scheme]);

  return null;
};
