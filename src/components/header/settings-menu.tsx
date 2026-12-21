import {
  ToggleButtonGroup,
  ToggleButton,
  useColorScheme,
  Box,
  Drawer,
  Typography,
  Stack,
  Divider,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import SettingsBrightnessOutlinedIcon from "@mui/icons-material/SettingsBrightnessOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { useId, useState, type ReactNode } from "react";
import { useText, type Texts } from "../../i18n";

const SETTINGS_ID = "settings-menu";

export const SettingsMenu = () => {
  const [open, setOpen] = useState(false);
  const text = useText().nav;

  return (
    <>
      <IconButton
        onClick={() => setOpen(true)}
        aria-label={text.openSettings}
        aria-expanded={open}
        aria-controls={SETTINGS_ID}
        color="inherit"
        edge="end"
      >
        <SettingsOutlinedIcon />
      </IconButton>
      <Drawer id={SETTINGS_ID} open={open} onClose={() => setOpen(false)} anchor="right">
        <Box sx={{ width: 280 }}>
          <Stack
            alignItems="center"
            direction="row"
            justifyContent="space-between"
            padding={1}
          >
            <Typography variant="h6" component="h2" sx={{ pl: 1 }}>
              {text.settings}
            </Typography>
            <IconButton onClick={() => setOpen(false)} aria-label={text.closeSettings}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <Divider />
          <Box sx={{ p: 2 }}>
            <Mode text={text} />
          </Box>
        </Box>
      </Drawer>
    </>
  );
};

type ColorMode = "light" | "dark" | "system";

const Mode = ({ text }: { text: Texts["nav"] }) => {
  const { mode, setMode } = useColorScheme();
  const labelId = useId();

  const options: Array<{ value: ColorMode; label: string; icon: ReactNode }> = [
    { value: "light", label: text.modeLight, icon: <LightModeOutlinedIcon fontSize="small" /> },
    { value: "system", label: text.modeSystem, icon: <SettingsBrightnessOutlinedIcon fontSize="small" /> },
    { value: "dark", label: text.modeDark, icon: <DarkModeOutlinedIcon fontSize="small" /> },
  ];

  return (
    <>
      <Typography id={labelId} variant="subtitle1" component="h3" gutterBottom>
        {text.mode}
      </Typography>
      <ToggleButtonGroup
        exclusive
        fullWidth
        aria-labelledby={labelId}
        // Clicking the selected option again sends null; keep the current mode then.
        onChange={(_event, newMode: ColorMode | null) => {
          if (newMode) setMode(newMode);
        }}
        size="small"
        value={mode ?? "system"}
      >
        {options.map((option) => (
          <ToggleButton
            key={option.value}
            value={option.value}
            sx={{ flexDirection: "column", gap: 0.5, textTransform: "none" }}
          >
            {option.icon}
            {option.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </>
  );
};
