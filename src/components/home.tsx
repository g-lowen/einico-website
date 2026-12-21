import { Hero } from "./hero";
import { ContentSection } from "./content-section";
import { Box } from "@mui/material";
import { useText } from "../i18n";

export const Home = () => {
  const text = useText().home;

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", gap: { xs: 4, md: 12 } }}
    >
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
