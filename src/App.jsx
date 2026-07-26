import { Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import PageLayout from "./components/layout/PageLayout";

import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import EngineeringPage from "./pages/EngineeringPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <>
      <Routes>
        <Route element={<PageLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/engineering" element={<EngineeringPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Analytics />
    </>
  );
}

export default App;