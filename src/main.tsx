import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./app.tsx";
import {
  createTheme,
  CssBaseline,
  responsiveFontSizes,
  ThemeProvider,
} from "@mui/material";
import { BRAND_YELLOW, BRAND_YELLOW_ON_LIGHT } from "./components/brand-name";

// responsiveFontSizes scales headings down on small screens.
const theme = responsiveFontSizes(
  createTheme({
    colorSchemes: {
      // Primary is the logo's yellow: a darker shade on white, the bright one on dark.
      light: { palette: { primary: { main: BRAND_YELLOW_ON_LIGHT, contrastText: "#000" } } },
      dark: { palette: { primary: { main: BRAND_YELLOW, contrastText: "#000" } } },
    },
  })
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>
);
