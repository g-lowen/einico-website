import { AppBar, Box, Toolbar } from "@mui/material";
import { Link } from "react-router-dom";
import { SettingsMenu } from "./settings-menu";
import { Navigation } from "./navigation";
import { Logo } from "../logo";

export const Header = () => {
  return (
    <AppBar color="inherit" position="static" elevation={0}>
      <Toolbar sx={{ display: "flex" }}>
        <Navigation />
        <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <Box
            component={Link}
            to="/"
            aria-label="Einico, home"
            sx={{ display: "block", paddingBlock: 1 }}
          >
            <Logo sx={{ height: { xs: 40, md: 52 } }} />
          </Box>
        </Box>
        <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
          <SettingsMenu />
        </Box>
      </Toolbar>
    </AppBar>
  );
};
