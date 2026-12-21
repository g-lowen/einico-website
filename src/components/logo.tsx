import { Box, type SxProps, type Theme } from "@mui/material";
import { useId } from "react";

const PETAL_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

interface LogoProps {
  sx?: SxProps<Theme>;
}

/**
 * Einico logo: a golden flower followed by the word mark.
 * The gold is darker in light mode and brighter in dark mode, so the logo
 * keeps enough contrast against either background.
 */
export const Logo = ({ sx }: LogoProps) => {
  const id = useId();
  const gradientId = `${id}-gold`;
  const petalId = `${id}-petal`;

  return (
    <Box
      component="svg"
      viewBox="0 0 390 110"
      aria-hidden="true"
      focusable="false"
      sx={[
        (theme) => ({
          display: "block",
          height: 40,
          width: "auto",
          "--gold-1": "#6E5016",
          "--gold-2": "#9A7526",
          "--gold-3": "#7E5E1C",
          ...theme.applyStyles("dark", {
            "--gold-1": "#B8923A",
            "--gold-2": "#E6CC7A",
            "--gold-3": "#C9A24A",
          }),
        }),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="400"
          y2="110"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" style={{ stopColor: "var(--gold-1)" }} />
          <stop offset="0.6" style={{ stopColor: "var(--gold-2)" }} />
          <stop offset="1" style={{ stopColor: "var(--gold-3)" }} />
        </linearGradient>
        <path id={petalId} d="M0 -17 Q11 -34 0 -52 Q-11 -34 0 -17 Z" />
      </defs>
      <g fill={`url(#${gradientId})`}>
        <g transform="translate(55 55)">
          {PETAL_ANGLES.map((angle) => (
            <use key={angle} href={`#${petalId}`} transform={`rotate(${angle})`} />
          ))}
        </g>
        <g transform="translate(124 25)">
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
        </g>
      </g>
    </Box>
  );
};
