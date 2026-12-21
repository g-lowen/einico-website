import { Box } from "@mui/material";
import { Hero } from "./hero";
import { ContentSection } from "./content-section";
import { ServiceList } from "./service-list";
import { useText } from "../i18n";
import { PageMeta } from "./page-meta";

export const Services = () => {
  const { services: text, meta } = useText();
  const [processes, tasks] = text.columns;

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", gap: { xs: 6, md: 10 } }}
    >
      <PageMeta title={meta.services.title} description={meta.services.description} />
      <Hero title={text.hero.title} subtitle={text.hero.subtitle} />

      <ContentSection image={{ name: "vinterskrud-6", alt: text.dividerImageAlt, eager: true }} />

      <ServiceList title={processes.title} groups={processes.groups} />

      <ServiceList title={tasks.title} groups={tasks.groups} />

      <ContentSection image={{ name: "vinterskrud-3", alt: text.bannerImageAlt }} />
    </Box>
  );
};
