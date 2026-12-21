import { useColorScheme } from "@mui/material";
import { useEffect } from "react";
import { BRAND_YELLOW, BRAND_YELLOW_ON_LIGHT } from "./brand-name";

const faviconUrl = (color: string) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><path fill="${color}" d="M10 0H50V12H24V24H46V36H24V48H50V60H10Z"/></svg>`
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
