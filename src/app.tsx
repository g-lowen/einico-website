import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./components/home";
import { About } from "./components/about";
import { Header } from "./components/header/header";
import { Footer } from "./components/footer/footer";
import NotFound from "./components/not-found";

export const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};
