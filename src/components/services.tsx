import { Box } from "@mui/material";
import { Hero } from "./hero";
import { ContentSection } from "./content-section";
import { ServiceList } from "./service-list";
import { useText } from "../i18n";

export const Services = () => {
  const text = useText().services;
  const [processes, tasks] = text.columns;

  return (
    <Box
      component="main"
      sx={{ display: "flex", flexDirection: "column", gap: { xs: 8, md: 14 } }}
    >
      <Hero title={text.hero.title} subtitle={text.hero.subtitle} />

      <ContentSection image={{ name: "vinterskrud-6", alt: text.dividerImageAlt, eager: true }} />

      <ServiceList title={processes.title} groups={processes.groups} />

      <ServiceList title={tasks.title} groups={tasks.groups} />

      <ContentSection image={{ name: "vinterskrud-3", alt: text.bannerImageAlt }} />
    </Box>
  );
};
