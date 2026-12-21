import { Hero } from "./hero";
import { ContentSection } from "./content-section";
import { Box } from "@mui/material";
import { useText } from "../i18n";
import { PageMeta } from "./page-meta";

export const Home = () => {
  const { home: text, meta } = useText();

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", gap: { xs: 4, md: 12 } }}
    >
      <PageMeta title={meta.home.title} description={meta.home.description} />
      <Hero title={text.hero.title} subtitle={text.hero.subtitle} />

      <ContentSection
        title={text.services.title}
        description={text.services.paragraphs}
        imagePosition="left"
        image={{
          name: "vinterskrud-2",
          alt: text.services.imageAlt,
          eager: true,
        }}
        link={{ to: "/services", label: text.services.link }}
      />
      <ContentSection
        title={text.about.title}
        description={text.about.paragraphs}
        imagePosition="right"
        image={{
          name: "vinterskrud-1",
          alt: text.about.imageAlt,
        }}
      />
      <ContentSection
        image={{
          name: "vinterskrud-3",
          alt: text.bannerImageAlt,
        }}
      />
    </Box>
  );
};
