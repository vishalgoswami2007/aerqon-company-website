import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import ScrollToTop from "../../routes/ScrollToTop";

function PageLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#05070c] text-white">
      <ScrollToTop />

      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default PageLayout;