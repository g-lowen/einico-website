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
import { useText } from "../../i18n";

export const SettingsMenu = () => {
  const [open, setOpen] = useState(false);
  const text = useText().nav;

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
            <Typography variant="h6">{text.settings}</Typography>
            <IconButton onClick={toggleDrawer(false)} size="small">
              ❌
            </IconButton>
          </Stack>
          <Divider />
          <Stack padding={1} spacing={2}>
            <Typography variant="subtitle1">{text.mode}</Typography>
            <Mode />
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
