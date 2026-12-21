import { Box, Container, Typography } from "@mui/material";

interface HeroProps {
  title: string;
  subtitle?: string;
}

export const Hero = ({ title, subtitle }: HeroProps) => {
  return (
    <Box
      sx={{
        paddingTop: { xs: 4, md: 8 },
        overflowWrap: "break-word",
        textAlign: "center",
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h3"
          component="h1"
          fontWeight={400}
          sx={{
            fontSize: { xs: "2rem", md: "2.625rem" },
            // Arial has no semi-bold, so thicken the regular weight slightly.
            WebkitTextStroke: "0.8px currentColor",
            textTransform: "uppercase",
            letterSpacing: "0.03em",
            mb: 1.5,
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="h5" component="p">
            {subtitle}
          </Typography>
        )}
      </Container>
    </Box>
  );
};
