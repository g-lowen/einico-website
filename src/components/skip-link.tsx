import { Box } from "@mui/material";
import { useText } from "../i18n";

export const MAIN_CONTENT_ID = "main-content";

/**
 * First focusable element on the page. Hidden until it gets keyboard focus,
 * then lets keyboard users jump past the header straight to the content.
 */
export const SkipLink = () => {
  const text = useText().nav;

  return (
    <Box
      component="a"
      href={`#${MAIN_CONTENT_ID}`}
      sx={{
        position: "absolute",
        left: 16,
        top: -100,
        zIndex: (theme) => theme.zIndex.tooltip,
        px: 2,
        py: 1,
        borderRadius: 1,
        bgcolor: "background.paper",
        color: "text.primary",
        boxShadow: 3,
        "&:focus": { top: 16 },
      }}
    >
      {text.skipToContent}
    </Box>
  );
};
