import { Box, Link } from "@mui/material";
import { Hero } from "./hero";
import { ContentSection } from "./content-section";
import { useText } from "../i18n";
import { PageMeta } from "./page-meta";

export const Contact = () => {
  const { contact: text, company, meta } = useText();

  return (
    <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: { xs: 5, md: 8 } }}>
      <PageMeta title={meta.contact.title} description={meta.contact.description} />

      <Box>
        <Hero title={text.hero.title} subtitle={text.hero.subtitle} hideTitle />
        <Box sx={{ textAlign: "center", paddingInline: 2, mt: 2 }}>
          <Link href={`mailto:${company.email}`} underline="hover" variant="h5">
            {company.email}
          </Link>
        </Box>
      </Box>

      {/* On short screens the photo sits right on top of the footer. */}
      <Box sx={{ mt: "auto" }}>
        <ContentSection image={{ name: "vinterskrud-3", alt: text.bannerImageAlt }} />
      </Box>
    </Box>
  );
};
