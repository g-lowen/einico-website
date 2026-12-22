import { Link as RouterLink } from "react-router-dom";
import { Box, Link } from "@mui/material";
import { Hero } from "./hero";
import { ContentSection } from "./content-section";
import { useText } from "../i18n";
import { PageMeta } from "./page-meta";

export default function NotFound() {
  const { notFound: text, meta } = useText();

  return (
    <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: { xs: 5, md: 8 } }}>
      <PageMeta title={meta.notFound.title} description={meta.notFound.description} noindex />

      <Hero title={text.title} subtitle={text.text}>
        <Link component={RouterLink} to="/" underline="always" variant="h5" color="inherit">
          {text.link}
        </Link>
      </Hero>

      {/* On short screens the photo sits right on top of the footer. */}
      <Box sx={{ mt: "auto" }}>
        <ContentSection image={{ name: "vinterskrud-3", alt: text.bannerImageAlt }} />
      </Box>
    </Box>
  );
}
