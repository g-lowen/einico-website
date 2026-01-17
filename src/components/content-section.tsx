import { Box, Container, Typography, Grid } from "@mui/material";

interface ContentSectionProps {
  title?: string;
  description?: string[];
  imagePosition?: "left" | "right";
  image?: {
    url: string;
    alt: string;
    imageHeight?: number;
  };
}

export const ContentSection = ({
  title,
  description,
  imagePosition,
  image,
}: ContentSectionProps) => {
  const hasTextLayout = imagePosition !== undefined;
  const isImageLeft = imagePosition === "left";

  const imageElement = image ? (
    <Box
      component="img"
      src={image.url}
      alt={image.alt}
      sx={{
        width: "100%",
        height: image?.imageHeight ?? 300,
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
        <Typography variant="h4" gutterBottom fontWeight="bold">
          {title}
        </Typography>
      )}
      {description?.map((paragraph, index) => (
        <Typography key={index} variant="body1">
          {paragraph}
        </Typography>
      ))}
    </Grid>
  ) : null;

  return hasTextLayout ? (
    <Container maxWidth="lg">
      <Grid
        container
        spacing={4}
        alignItems="center"
        direction={hasTextLayout && !isImageLeft ? "row-reverse" : "row"}
      >
        {imageBox}
        {textContent}
      </Grid>
    </Container>
  ) : (
    <Box>{imageBox}</Box>
  );
};
