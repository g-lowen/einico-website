import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_URL } from "../site";

interface PageMetaProps {
  title: string;
  description: string;
  /** Ask search engines not to index this page (e.g. the 404 page). */
  noindex?: boolean;
}

const setTag = (selector: string, attr: "content" | "href", value: string) => {
  document.head.querySelector(selector)?.setAttribute(attr, value);
};

/**
 * Updates the browser tab title, meta description and canonical URL for the
 * current page. The tags themselves are added to index.html at build time.
 */
export const PageMeta = ({ title, description, noindex = false }: PageMetaProps) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const url = `${SITE_URL}${pathname}`;

    document.title = title;
    setTag('meta[name="description"]', "content", description);
    setTag('link[rel="canonical"]', "href", url);
    setTag('meta[property="og:title"]', "content", title);
    setTag('meta[property="og:description"]', "content", description);
    setTag('meta[property="og:url"]', "content", url);

    if (!noindex) return;
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => robots.remove();
  }, [title, description, noindex, pathname]);

  return null;
};
