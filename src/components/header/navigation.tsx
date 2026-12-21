import {
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItem as MuiListItem,
  ListItemButton,
  ListItemText,
  Stack,
  Typography,
  Divider,
} from "@mui/material";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useText, type Texts } from "../../i18n";

const navItems: Array<{ labelKey: keyof Texts["nav"]; path: string }> = [
  { labelKey: "home", path: "/" },
  { labelKey: "services", path: "/services" },
  { labelKey: "contact", path: "/contact" },
];

export const Navigation = () => {
  return (
    <Box sx={{ display: "flex" }}>
      <Mobile />
      <DeskTop />
    </Box>
  );
};

const DeskTop = () => {
  return (
    <List sx={{ display: { xs: "none", md: "flex" } }}>
      {navItems.map((item) => (
        <ListItem {...item} key={item.labelKey} />
      ))}
    </List>
  );
};

const Mobile = () => {
  const [open, setOpen] = useState(false);
  const text = useText().nav;

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  return (
    <Box sx={{ display: { xs: "block", md: "none" } }}>
      <Button
        onClick={toggleDrawer(true)}
        sx={{
          fontSize: 24,
          color: "inherit",
        }}
      >
        ☰
      </Button>
      <Drawer open={open} onClose={toggleDrawer(false)} anchor="left">
        <Box role="presentation" sx={{ width: 250 }}>
          <Stack
            alignItems="center"
            direction="row"
            justifyContent="space-between"
            padding={1}
          >
            <Typography variant="h6">{text.menu}</Typography>
            <IconButton onClick={toggleDrawer(false)} size="small">
              ❌
            </IconButton>
          </Stack>
          <Divider />
          <List>
            {navItems.map((item) => (
              <ListItem {...item} key={item.labelKey} onToggle={setOpen} />
            ))}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
};

const ListItem = ({
  labelKey,
  path,
  onToggle,
}: {
  labelKey: keyof Texts["nav"];
  path: string;
  onToggle?: (newOpen: boolean) => void;
}) => {
  const location = useLocation();
  const label = useText().nav[labelKey];
  const isSelected = location.pathname === path;

  return (
    <MuiListItem disablePadding>
      <ListItemButton
        component={Link}
        selected={isSelected}
        to={path}
        onClick={() => onToggle?.(false)}
        sx={{ whiteSpace: "nowrap", "&.Mui-selected": { color: "primary.main" } }}
      >
        <ListItemText primary={label} />
      </ListItemButton>
    </MuiListItem>
  );
};
