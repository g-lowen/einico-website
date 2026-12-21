import { AppBar, Box, Toolbar } from "@mui/material";
import { Link } from "react-router-dom";
import { SettingsMenu } from "./settings-menu";
import { Navigation } from "./navigation";
import { Logo } from "../logo";
import { useText } from "../../i18n";

/** Like the gray line under the title on the client's slides, in the footer's color. */
const HEADER_LINE = {
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 0,
    // Full width, inset by the same padding as the toolbar.
    insetInline: { xs: 16, sm: 24 },
    height: 2,
    bgcolor: "grey.900",
  },
} as const;

export const Header = () => {
  const text = useText().nav;

  return (
    <AppBar color="inherit" position="sticky" elevation={0} sx={HEADER_LINE}>
      {/* Equal side columns keep the logo centered whatever the menu's width. */}
      <Toolbar variant="dense" sx={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 2 }}>
        <Navigation />
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Box
            component={Link}
            to="/"
            aria-label={text.homeLink}
            sx={{ display: "block", paddingBlock: 0.5 }}
          >
            <Logo sx={{ height: { xs: 32, md: 40 } }} />
          </Box>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <SettingsMenu />
        </Box>
      </Toolbar>
    </AppBar>
  );
};
