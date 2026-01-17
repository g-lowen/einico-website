import { AppBar, Box, Toolbar, Typography } from "@mui/material";
import { SettingsMenu } from "./settings-menu";
import { Navigation } from "./navigation";

export const Header = () => {
  return (
    <AppBar color="inherit" position="static" elevation={0}>
      <Toolbar sx={{ display: "flex" }}>
        <Navigation />
        <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <Typography variant="h6" component="div">
            Einico
          </Typography>
        </Box>
        <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
          <SettingsMenu />
        </Box>
      </Toolbar>
    </AppBar>
  );
};
