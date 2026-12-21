import {
  Box,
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
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useText, type Texts } from "../../i18n";

type NavKey = "home" | "services" | "contact";

const navItems: Array<{ labelKey: NavKey; path: string }> = [
  { labelKey: "home", path: "/" },
  { labelKey: "services", path: "/services" },
  { labelKey: "contact", path: "/contact" },
];

const MOBILE_MENU_ID = "mobile-menu";

export const Navigation = () => {
  const text = useText().nav;

  return (
    <Box component="nav" aria-label={text.mainMenu} sx={{ display: "flex" }}>
      <Mobile text={text} />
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

const Mobile = ({ text }: { text: Texts["nav"] }) => {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ display: { xs: "block", md: "none" } }}>
      <IconButton
        onClick={() => setOpen(true)}
        aria-label={text.openMenu}
        aria-expanded={open}
        aria-controls={MOBILE_MENU_ID}
        color="inherit"
        edge="start"
      >
        <MenuIcon />
      </IconButton>
      <Drawer id={MOBILE_MENU_ID} open={open} onClose={() => setOpen(false)} anchor="left">
        <Box sx={{ width: 250 }}>
          <Stack
            alignItems="center"
            direction="row"
            justifyContent="space-between"
            padding={1}
          >
            <Typography variant="h6" component="h2" sx={{ pl: 1 }}>
              {text.menu}
            </Typography>
            <IconButton onClick={() => setOpen(false)} aria-label={text.closeMenu}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <Divider />
          <List>
            {navItems.map((item) => (
              <ListItem {...item} key={item.labelKey} onNavigate={() => setOpen(false)} />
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
  onNavigate,
}: {
  labelKey: NavKey;
  path: string;
  onNavigate?: () => void;
}) => {
  const location = useLocation();
  const label = useText().nav[labelKey];
  const isSelected = location.pathname === path;

  return (
    <MuiListItem disablePadding>
      <ListItemButton
        component={Link}
        selected={isSelected}
        aria-current={isSelected ? "page" : undefined}
        to={path}
        onClick={onNavigate}
        sx={(theme) => ({
          whiteSpace: "nowrap",
          // A darker blue in light mode keeps enough contrast on the selected background.
          "&.Mui-selected": {
            color: "primary.dark",
            ...theme.applyStyles("dark", { color: "primary.main" }),
          },
        })}
      >
        <ListItemText primary={label} />
      </ListItemButton>
    </MuiListItem>
  );
};
