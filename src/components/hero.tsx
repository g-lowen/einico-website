import { Box, Container, Typography } from "@mui/material";

/** Hides an element on screen but keeps it for screen readers. */
const visuallyHidden = {
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
} as const;

interface HeroProps {
  title: string;
  subtitle?: string;
  /** Keeps the title for screen readers and search engines but hides it on screen. */
  hideTitle?: boolean;
}

export const Hero = ({ title, subtitle, hideTitle = false }: HeroProps) => {
  return (
    <Box
      sx={{
        paddingTop: { xs: 3, md: 6 },
        overflowWrap: "break-word",
        textAlign: "center",
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h3"
          component="h1"
          fontWeight={400}
          sx={hideTitle ? visuallyHidden : {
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
