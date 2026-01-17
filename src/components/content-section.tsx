import { Box, Container, Typography, Grid } from "@mui/material";

interface ContentSectionProps {
  title?: string;
  description?: string[];
  imagePosition?: "left" | "right";
}

export const ContentSection = ({
  title,
  description,
  imagePosition,
}: ContentSectionProps) => {
  const hasTextLayout = imagePosition !== undefined;
  const isImageLeft = imagePosition === "left";

  const imageBox = (
    <Grid size={{ xs: 12, md: hasTextLayout ? 6 : 12 }}>
      <ImagePlaceholder />
    </Grid>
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

  return (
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
  );
};

const ImagePlaceholder = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: 300,
        bgcolor: "grey.200",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 2,
      }}
    >
      <Typography variant="h6" color="black">
        Image Placeholder
      </Typography>
    </Box>
  );
};
