import { Hero } from "./hero";
import { ContentSection } from "./content-section";
import { Box } from "@mui/material";

export const Home = () => {
  return (
    <Box
      component="main"
      sx={{ display: "flex", flexDirection: "column", gap: { xs: 4, md: 12 } }}
    >
      <Hero
        title="Transform Your Business"
        subtitle="Expert consulting services to drive growth and innovation"
      />

      <ContentSection
        title="Våra tjänster"
        description={[
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
        ]}
        imagePosition="left"
        image={{
          name: "vinterskrud-2",
          alt: "Strategic Planning",
          eager: true,
        }}
      />
      <ContentSection
        title="Om Einico AB"
        description={[
          "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.",
          "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi.",
        ]}
        imagePosition="right"
        image={{
          name: "vinterskrud-1",
          alt: "Digital Transformation",
        }}
      />
      <ContentSection
        image={{
          name: "vinterskrud-3",
          alt: "Full width image",
          imageHeight: 400,
        }}
      />
    </Box>
  );
};
