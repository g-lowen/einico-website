// Site-wide settings shared by the app and the build (vite.config.ts).

/** Public address of the site, without a trailing slash. */
export const SITE_URL = "https://einico.com";

/**
 * Pages of the site. Keep in sync with the routes in app.tsx.
 * `meta` is the key of the page's title and description in en.json under "meta".
 * The build writes one HTML file per page and lists them in sitemap.xml.
 */
export const SITE_ROUTES = [
  { path: "/", meta: "home" },
  { path: "/services", meta: "services" },
  { path: "/contact", meta: "contact" },
] as const;
