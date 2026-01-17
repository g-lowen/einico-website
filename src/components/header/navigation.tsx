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

const navItems = ["Home", "Contact"];

export const Navigation = () => {
  return (
    <Box sx={{ flex: 1, display: "flex" }}>
      <Mobile />
      <DeskTop />
    </Box>
  );
};

const DeskTop = () => {
  return (
    <List sx={{ display: { xs: "none", md: "flex" } }}>
      {navItems.map((item) => (
        <ListItem item={item} key={item} />
      ))}
    </List>
  );
};

const Mobile = () => {
  const [open, setOpen] = useState(false);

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
            <Typography variant="h6">Menu</Typography>
            <IconButton onClick={toggleDrawer(false)} size="small">
              ❌
            </IconButton>
          </Stack>
          <Divider />
          <List>
            {navItems.map((item) => (
              <ListItem item={item} key={item} onToggle={setOpen} />
            ))}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
};

const ListItem = ({
  item,
  onToggle,
}: {
  item: string;
  onToggle?: (newOpen: boolean) => void;
}) => {
  const location = useLocation();
  const path = item === "Home" ? "/" : `/${item.toLowerCase()}`;
  const isSelected = location.pathname === path;

  return (
    <MuiListItem disablePadding>
      <ListItemButton
        component={Link}
        selected={isSelected}
        to={path}
        onClick={() => onToggle?.(false)}
        sx={{ "&.Mui-selected": { color: "primary.main" } }}
      >
        <ListItemText primary={item} />
      </ListItemButton>
    </MuiListItem>
  );
};
