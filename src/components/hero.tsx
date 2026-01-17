import { Box, Container, Typography } from "@mui/material";

interface HeroProps {
  title: string;
  subtitle: string;
}

export const Hero = ({ title, subtitle }: HeroProps) => {
  return (
    <Box
      sx={{
        paddingTop: { xs: 4, md: 8 },
        textAlign: "center",
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h2" gutterBottom fontWeight="bold">
          {title}
        </Typography>
        <Typography variant="h5" gutterBottom>
          {subtitle}
        </Typography>
      </Container>
    </Box>
  );
};
