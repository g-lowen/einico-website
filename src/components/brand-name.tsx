import { Box } from "@mui/material";

/** The yellow of the Einico logo. */
export const BRAND_YELLOW = "#FFC000";

/**
 * The same hue, darkened for light backgrounds. It keeps a contrast of
 * about 3.3:1 on white, where the bright yellow only reaches 1.6:1.
 */
export const BRAND_YELLOW_ON_LIGHT = "#B38600";

const BRAND_PATTERN = /(Einico)/;

interface BrandNameProps {
  text: string;
}

/**
 * Renders the text with every "Einico" in the brand yellow and in capitals.
 * Only for dark backgrounds, such as the footer.
 */
export const BrandName = ({ text }: BrandNameProps) => (
  <>
    {text.split(BRAND_PATTERN).map((part, index) =>
      // split with a capture group puts the matches at odd indices.
      index % 2 === 1 ? (
        <Box key={index} component="span" sx={{ color: BRAND_YELLOW, textTransform: "uppercase" }}>
          {part}
        </Box>
      ) : (
        part
      )
    )}
  </>
);
