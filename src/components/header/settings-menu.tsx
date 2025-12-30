import {
  ToggleButtonGroup,
  ToggleButton,
  useColorScheme,
  Box,
  Button,
  Drawer,
  Typography,
  Stack,
  Divider,
  IconButton,
} from "@mui/material";
import { useState } from "react";

export const SettingsMenu = () => {
  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  return (
    <>
      <Button
        onClick={toggleDrawer(true)}
        sx={{
          fontSize: 24,
        }}
      >
        ⚙️
      </Button>
      <Drawer open={open} onClose={toggleDrawer(false)} anchor="right">
        <Box role="presentation" sx={{ width: 250 }}>
          <Stack
            alignItems="center"
            direction="row"
            justifyContent="space-between"
            padding={1}
          >
            <Typography variant="h6">Settings</Typography>
            <IconButton onClick={toggleDrawer(false)} size="small">
              ❌
            </IconButton>
          </Stack>
          <Divider />
          <Stack padding={1} spacing={2}>
            <Typography variant="subtitle1">Mode</Typography>
            <Mode />
            <Typography variant="subtitle1">Language</Typography>
            <Language />
          </Stack>
        </Box>
      </Drawer>
    </>
  );
};

const Mode = () => {
  const { mode, setMode } = useColorScheme();

  return (
    <ToggleButtonGroup
      exclusive
      fullWidth
      onChange={(_event, newMode: "light" | "dark" | "system") => {
        setMode(newMode);
      }}
      size="medium"
      value={mode}
    >
      <ToggleButton value="dark" disabled={mode === "dark"}>
        🌙
      </ToggleButton>
      <ToggleButton value="system" disabled={mode === "system"}>
        ⚙️
      </ToggleButton>
      <ToggleButton value="light" disabled={mode === "light"}>
        ☀️
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

const Language = () => {
  // TODO: Add language context/provider
  const [language, setLanguage] = useState<"en" | "sv" | "fi">("en");

  return (
    <ToggleButtonGroup
      exclusive
      fullWidth
      onChange={(_event, newLanguage: "en" | "sv" | "fi") => {
        setLanguage(newLanguage);
      }}
      size="medium"
      value={language}
    >
      <ToggleButton value="en" disabled={language === "en"}>
        🇬🇧
      </ToggleButton>
      <ToggleButton value="sv" disabled={language === "sv"}>
        🇸🇪
      </ToggleButton>
      <ToggleButton value="fi" disabled={language === "fi"}>
        🇫🇮
      </ToggleButton>
    </ToggleButtonGroup>
  );
};
