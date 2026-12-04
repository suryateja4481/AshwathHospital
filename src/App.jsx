import { useCallback, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import CtaBand from "./components/CtaBand.jsx";
import AppointmentModal from "./components/AppointmentModal.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Departments from "./pages/Departments.jsx";
import Doctors from "./pages/Doctors.jsx";
import Facilities from "./pages/Facilities.jsx";
import PatientGuide from "./pages/PatientGuide.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import HealthPackages from "./pages/HealthPackages.jsx";

import { ROUTES } from "./data/site.js";
import { applyPageMeta } from "./seo.js";

/**
 * Jump to the top on navigation, unless the link carried a #hash - in which
 * case scroll that element into view once the new page has painted.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      // rAF gives the incoming route one frame to mount before we measure.
      const raf = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return () => cancelAnimationFrame(raf);
    }
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname, hash]);

  return null;
}

/** Keep title, meta description and canonical in step with the route. */
function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    applyPageMeta(pathname);
  }, [pathname]);
}

export default function App() {
  const [booking, setBooking] = useState(false);
  const { pathname } = useLocation();
  usePageMeta();

  // Every real route opens on a dark hero or banner, so the header can sit
  // over it transparently. The 404 page does not, so it keeps a solid header
  // and main is padded to clear it.
  const overlayHeader = ROUTES.some((n) => n.to === pathname);

  const openBooking = useCallback(() => setBooking(true), []);
  const closeBooking = useCallback(() => setBooking(false), []);

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollManager />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-accent-500 focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>

      <Header onBook={openBooking} overlay={overlayHeader} />

      <main id="main" className={`flex-1 ${overlayHeader ? "" : "pt-[60px] lg:pt-[68px]"}`}>
        <Routes>
          <Route path="/" element={<Home onBook={openBooking} />} />
          <Route path="/about" element={<About />} />
          <Route path="/departments" element={<Departments onBook={openBooking} />} />
          <Route path="/doctors" element={<Doctors onBook={openBooking} />} />
          <Route path="/health-packages" element={<HealthPackages onBook={openBooking} />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/patient-guide" element={<PatientGuide onBook={openBooking} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <CtaBand onBook={openBooking} />
      <Footer onBook={openBooking} />

      <AppointmentModal open={booking} onClose={closeBooking} />
    </div>
  );
}
