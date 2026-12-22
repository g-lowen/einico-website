import type { ReactNode } from "react";
import { Box, Container, Typography } from "@mui/material";
import { ResponsiveImage } from "./responsive-image";

/** Hides an element on screen but keeps it for screen readers. */
const visuallyHidden = {
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
} as const;

/** The photo behind every page's heading. */
const HERO_IMAGE = "vinterskrud-6";

interface HeroProps {
  title: string;
  subtitle?: string;
  /** Keeps the title for screen readers and search engines but hides it on screen. */
  hideTitle?: boolean;
  /** Shows the heading on the photo. Turn off for pages with little content. */
  withImage?: boolean;
  /** Shown under the subtitle, such as a link. */
  children?: ReactNode;
}

export const Hero = ({ title, subtitle, hideTitle = false, withImage = true, children }: HeroProps) => {
  return (
    <Box
      sx={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        overflowWrap: "break-word",
        textAlign: "center",
        ...(withImage
          ? {
              minHeight: { xs: 280, md: 420 },
              paddingBlock: { xs: 5, md: 8 },
              color: "common.white",
              // The photo is bright: darken it so the white text stays readable.
              bgcolor: "grey.900",
              "& h1, & p": { textShadow: "0 1px 10px rgba(0, 0, 0, 0.55)" },
            }
          : { paddingTop: { xs: 3, md: 6 } }),
      }}
    >
      {/* Decorative, so an empty alt keeps screen readers from announcing it. */}
      {withImage && <ResponsiveImage
        name={HERO_IMAGE}
        alt=""
        sizes="100vw"
        eager
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.45,
        }}
      />}
      <Container maxWidth="md" sx={{ position: "relative" }}>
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
        {children && <Box sx={{ mt: 2 }}>{children}</Box>}
      </Container>
    </Box>
  );
};
