import { Box, Container, Typography, Grid } from "@mui/material";

interface ContentSectionProps {
  title?: string;
  description?: string[];
  imagePosition?: "left" | "right";
  image?: {
    url: string;
    alt: string;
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

  const imageBox = image ? (
    <Grid size={{ xs: 12, md: hasTextLayout ? 6 : 12 }}>
      <Box
        component="img"
        src={image.url}
        alt={image.alt}
        sx={{
          width: "100%",
          height: 300,
          objectFit: "cover",
          borderRadius: 2,
        }}
      />
    </Grid>
  ) : null;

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
    <Container maxWidth="lg" sx={{ paddingBlock: 8 }}>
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
    <Box sx={{ paddingBlock: 8 }}>{imageBox}</Box>
  );
};
