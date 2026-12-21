import { Box, type SxProps, type Theme } from "@mui/material";
import { BRAND_YELLOW, BRAND_YELLOW_ON_LIGHT } from "./brand-name";

interface LogoProps {
  sx?: SxProps<Theme>;
}

/**
 * Einico logo: the word mark.
 * Light mode uses a darker yellow so the logo stands out on a white background.
 */
export const Logo = ({ sx }: LogoProps) => (
  <Box
    component="svg"
    viewBox="0 0 260 60"
    aria-hidden="true"
    focusable="false"
    sx={[
      (theme) => ({
        display: "block",
        height: 40,
        width: "auto",
        fill: BRAND_YELLOW_ON_LIGHT,
        ...theme.applyStyles("dark", { fill: BRAND_YELLOW }),
      }),
      ...(Array.isArray(sx) ? sx : [sx]),
    ]}
  >
    {/* E */}
    <path d="M0 0H40V12H14V24H36V36H14V48H40V60H0Z" />
    {/* I */}
    <rect x="48" y="0" width="14" height="60" />
    {/* N */}
    <path d="M70 0H84L106 38V0H120V60H106L84 22V60H70Z" />
    {/* I */}
    <rect x="128" y="0" width="14" height="60" />
    {/* C */}
    <path d="M202.3 9.9A30 30 0 1 0 202.3 50.1L192.3 41A16.5 16.5 0 1 1 192.3 19Z" />
    {/* O */}
    <path
      fillRule="evenodd"
      d="M230 0A30 30 0 1 1 230 60A30 30 0 1 1 230 0ZM230 13.5A16.5 16.5 0 1 0 230 46.5A16.5 16.5 0 1 0 230 13.5Z"
    />
  </Box>
);
