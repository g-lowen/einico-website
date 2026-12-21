import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import en from "./src/locales/en.json";
import { SITE_ROUTES, SITE_URL } from "./src/site";

type PageMetaKey = keyof typeof en.meta & ("home" | "services" | "contact" | "notFound");

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Swaps the home page's title, description and URLs in index.html for another page's. */
const htmlForPage = (html: string, metaKey: PageMetaKey, url: string, noindex = false) => {
  const { title, description } = en.meta[metaKey];
  const setContent = (selector: string, value: string) =>
    (source: string) =>
      source.replace(
        new RegExp(`(<meta ${selector} content=")[^"]*(")`),
        `$1${escapeHtml(value)}$2`,
      );

  let page = html.replace(/<title>.*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  page = setContent('name="description"', description)(page);
  page = setContent('property="og:title"', title)(page);
  page = setContent('property="og:description"', description)(page);
  page = setContent('property="og:url"', url)(page);
  page = page.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  if (noindex) {
    page = page.replace("</head>", '  <meta name="robots" content="noindex">\n  </head>');
  }
  return page;
};

/**
 * SEO and static hosting:
 * - adds meta tags, link preview tags and structured data to index.html
 * - writes one HTML file per page (services.html, contact.html) with that page's
 *   title and description, so search engines and link previews see the right text
 * - writes 404.html, which GitHub Pages serves for unknown addresses
 * - writes robots.txt and sitemap.xml
 * Texts come from src/locales/en.json, the domain and pages from src/site.ts.
 */
const seo = (): Plugin => {
  let outDir = "dist";

  return {
    name: "einico-seo",

    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },

    transformIndexHtml(html) {
      const { home, siteName } = en.meta;
      const image = `${SITE_URL}/og-image.jpg`;

      // Structured data for search engines.
      const organization = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: siteName,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.svg`,
        image,
        description: home.description,
        email: en.company.email,
      };

      const meta = (attr: "name" | "property", key: string, content: string) => ({
        tag: "meta",
        // Vite escapes attribute values itself.
        attrs: { [attr]: key, content },
        injectTo: "head" as const,
      });

      const tags = [
        meta("name", "description", home.description),
        { tag: "link", attrs: { rel: "canonical", href: `${SITE_URL}/` }, injectTo: "head" as const },
        // Link previews (Facebook, LinkedIn, Slack, ...).
        meta("property", "og:type", "website"),
        meta("property", "og:site_name", siteName),
        meta("property", "og:title", home.title),
        meta("property", "og:description", home.description),
        meta("property", "og:url", `${SITE_URL}/`),
        meta("property", "og:image", image),
        meta("property", "og:image:width", "1200"),
        meta("property", "og:image:height", "630"),
        meta("name", "twitter:card", "summary_large_image"),
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify(organization),
          injectTo: "head" as const,
        },
      ];

      return {
        html: html.replace(/<title>.*<\/title>/, `<title>${escapeHtml(home.title)}</title>`),
        tags,
      };
    },

    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      });

      const urls = SITE_ROUTES.map(
        (route) => `  <url>\n    <loc>${SITE_URL}${route.path}</loc>\n  </url>`,
      ).join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },

    // Runs after index.html is written, so it can be copied per page.
    async closeBundle() {
      const indexPath = path.join(outDir, "index.html");
      const index = await readFile(indexPath, "utf8").catch(() => null);
      if (!index) return; // dev server or failed build

      for (const route of SITE_ROUTES) {
        if (route.path === "/") continue;
        // GitHub Pages serves /services from services.html without a redirect.
        const file = path.join(outDir, `${route.path.slice(1)}.html`);
        await writeFile(file, htmlForPage(index, route.meta, `${SITE_URL}${route.path}`));
      }

      await writeFile(
        path.join(outDir, "404.html"),
        htmlForPage(index, "notFound", `${SITE_URL}/`, true),
      );
    },
  };
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seo()],
});
