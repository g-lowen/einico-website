import { Box, type SxProps, type Theme } from "@mui/material";

// Widths produced by scripts/optimize-images.mjs.
const WIDTHS = [800, 1600, 2400];

interface ResponsiveImageProps {
  /** Base name in public/images, e.g. "vinterskrud-1". */
  name: string;
  alt: string;
  /** Tells the browser how wide the image is shown, so it can pick the right file. */
  sizes: string;
  /** Load immediately instead of when scrolled near. Use for images visible on page load. */
  eager?: boolean;
  sx?: SxProps<Theme>;
}

export const ResponsiveImage = ({
  name,
  alt,
  sizes,
  eager = false,
  sx,
}: ResponsiveImageProps) => (
  <Box
    component="img"
    src={`/images/${name}-1600.webp`}
    srcSet={WIDTHS.map((width) => `/images/${name}-${width}.webp ${width}w`).join(", ")}
    sizes={sizes}
    alt={alt}
    loading={eager ? "eager" : "lazy"}
    decoding="async"
    sx={sx}
  />
);
