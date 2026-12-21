import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import en from "./src/locales/en.json";
import { SITE_ROUTES, SITE_URL } from "./src/site";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/**
 * Adds SEO tags to index.html and writes robots.txt and sitemap.xml.
 * Texts come from src/locales/en.json, the domain from src/site.ts.
 */
const seo = (): Plugin => ({
  name: "einico-seo",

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
      // Link previews (Facebook, LinkedIn, Slack, ...). These crawlers don't run JavaScript,
      // so every page shares these values.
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
      (route) => `  <url>\n    <loc>${SITE_URL}${route}</loc>\n  </url>`,
    ).join("\n");
    this.emitFile({
      type: "asset",
      fileName: "sitemap.xml",
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    });
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seo()],
});
