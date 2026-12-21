import { Link as RouterLink } from "react-router-dom";
import { Box, Link } from "@mui/material";
import { Hero } from "./hero";
import { ContentSection } from "./content-section";
import { useText } from "../i18n";
import { PageMeta } from "./page-meta";

export default function NotFound() {
  const { notFound: text, meta } = useText();

  return (
    <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: { xs: 6, md: 10 } }}>
      <PageMeta title={meta.notFound.title} description={meta.notFound.description} noindex />

      <Box>
        <Hero title={text.title} subtitle={text.text} />
        <Box sx={{ textAlign: "center", paddingInline: 2, mt: 2 }}>
          <Link component={RouterLink} to="/" underline="hover" variant="h5">
            {text.link}
          </Link>
        </Box>
      </Box>

      {/* On short screens the photo sits right on top of the footer. */}
      <Box sx={{ mt: "auto" }}>
        <ContentSection image={{ name: "vinterskrud-3", alt: text.bannerImageAlt }} />
      </Box>
    </Box>
  );
}
