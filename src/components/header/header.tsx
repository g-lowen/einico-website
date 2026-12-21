import { AppBar, Box, Toolbar } from "@mui/material";
import { Link } from "react-router-dom";
import { SettingsMenu } from "./settings-menu";
import { Navigation } from "./navigation";
import { Logo } from "../logo";
import { useText } from "../../i18n";

export const Header = () => {
  const text = useText().nav;

  return (
    <AppBar color="inherit" position="static" elevation={0}>
      {/* Equal side columns keep the logo centered whatever the menu's width. */}
      <Toolbar sx={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 2 }}>
        <Navigation />
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Box
            component={Link}
            to="/"
            aria-label={text.homeLink}
            sx={{ display: "block", paddingBlock: 1 }}
          >
            <Logo sx={{ height: { xs: 40, md: 52 } }} />
          </Box>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <SettingsMenu />
        </Box>
      </Toolbar>
    </AppBar>
  );
};
