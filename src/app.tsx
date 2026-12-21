import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./components/home";
import { Services } from "./components/services";
import { Contact } from "./components/contact";
import { Header } from "./components/header/header";
import { Footer } from "./components/footer/footer";
import NotFound from "./components/not-found";
import { ScrollToTop } from "./components/scroll-to-top";

export const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};
