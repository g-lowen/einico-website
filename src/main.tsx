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
import { BRAND_YELLOW } from "./components/brand-name";

// responsiveFontSizes scales headings down on small screens.
const theme = responsiveFontSizes(
  createTheme({
    colorSchemes: {
      // Primary is the logo's yellow. On white it is darkened to an ochre that small
      // text can use (5.8:1, WCAG AA); dark mode uses the bright yellow.
      light: { palette: { primary: { main: "#806000" } } },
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
