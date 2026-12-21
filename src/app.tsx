import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import { Home } from "./components/home";
import { Services } from "./components/services";
import { Contact } from "./components/contact";
import { Header } from "./components/header/header";
import { Footer } from "./components/footer/footer";
import NotFound from "./components/not-found";
import { ScrollToTop } from "./components/scroll-to-top";
import { MAIN_CONTENT_ID, SkipLink } from "./components/skip-link";
import { FaviconSync } from "./components/favicon-sync";

export const App = () => {
  return (
    <BrowserRouter>
      <FaviconSync />
      <ScrollToTop />
      <SkipLink />
      <Header />
      {/* tabIndex -1 lets the skip link move keyboard focus here. */}
      <Box
        component="main"
        id={MAIN_CONTENT_ID}
        tabIndex={-1}
        // Fills the space between header and footer, so pages can push content down.
        sx={{ outline: "none", flexGrow: 1, display: "flex", flexDirection: "column" }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Box>
      <Footer />
    </BrowserRouter>
  );
};
