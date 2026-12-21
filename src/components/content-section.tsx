import { Box, Container, Typography, Grid, Link } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { ResponsiveImage } from "./responsive-image";

interface ContentSectionProps {
  title?: string;
  description?: string[];
  imagePosition?: "left" | "right";
  image?: {
    /** Base name in public/images, e.g. "vinterskrud-1". */
    name: string;
    alt: string;
    imageHeight?: number;
    eager?: boolean;
  };
  /** Makes the whole section clickable, leading to this page. */
  link?: {
    to: string;
    label: string;
  };
}

export const ContentSection = ({
  title,
  description,
  imagePosition,
  image,
  link,
}: ContentSectionProps) => {
  const hasTextLayout = imagePosition !== undefined;
  const isImageLeft = imagePosition === "left";

  const imageElement = image ? (
    <ResponsiveImage
      name={image.name}
      alt={image.alt}
      eager={image.eager}
      // Half of the lg container (1200px) on desktop, full width on mobile.
      sizes={hasTextLayout ? "(min-width: 900px) 600px, 100vw" : "100vw"}
      sx={{
        width: "100%",
        height: hasTextLayout
          ? { xs: 220, sm: 300 }
          : { xs: 240, md: image.imageHeight ?? 400 },
        objectFit: "cover",
        borderRadius: hasTextLayout ? 2 : 0,
        display: "block",
      }}
    />
  ) : null;

  const imageBox = hasTextLayout ? (
    <Grid size={{ xs: 12, md: 6 }}>{imageElement}</Grid>
  ) : (
    imageElement
  );

  const textContent = hasTextLayout ? (
    <Grid size={{ xs: 12, md: 6 }}>
      {title && (
        <Typography
          variant="h4"
          component="h2"
          gutterBottom
          fontWeight="bold"
          sx={{ textTransform: "uppercase", letterSpacing: "0.03em" }}
        >
          {title}
        </Typography>
      )}
      {description?.map((paragraph, index) => (
        <Typography key={index} variant="body1" sx={{ mb: 2 }}>
          {paragraph}
        </Typography>
      ))}
      {link && (
        <Link
          component={RouterLink}
          to={link.to}
          fontWeight="bold"
          underline="hover"
          sx={{
            // Stretch the link's click area over the whole section.
            "&::after": { content: '""', position: "absolute", inset: 0 },
          }}
        >
          {link.label} →
        </Link>
      )}
    </Grid>
  ) : null;

  return hasTextLayout ? (
    <Container maxWidth="lg">
      <Grid
        container
        spacing={{ xs: 2, md: 4 }}
        alignItems="center"
        // On mobile both items are full width, so the image always comes first.
        direction={{ xs: "row", md: isImageLeft ? "row" : "row-reverse" }}
        sx={
          link
            ? {
                position: "relative",
                "&:hover a": { textDecoration: "underline" },
                "&:has(a:focus-visible)": {
                  outline: "2px solid",
                  outlineColor: "primary.main",
                  outlineOffset: 8,
                  borderRadius: 2,
                },
                "& a:focus-visible": { outline: "none" },
              }
            : undefined
        }
      >
        {imageBox}
        {textContent}
      </Grid>
    </Container>
  ) : (
    <Box>{imageBox}</Box>
  );
};
