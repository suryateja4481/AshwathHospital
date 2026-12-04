import Hero from "../components/Hero.jsx";
import QuickStrip from "../components/QuickStrip.jsx";
import DepartmentsSection from "../components/DepartmentsSection.jsx";
import AboutSection from "../components/AboutSection.jsx";
import TheatreSection from "../components/TheatreSection.jsx";
import DoctorsSection from "../components/DoctorsSection.jsx";
import FacilitiesSection from "../components/FacilitiesSection.jsx";
import Testimonials from "../components/Testimonials.jsx";
import LocationSection from "../components/LocationSection.jsx";
import { Section, SectionHead } from "../components/ui.jsx";

export default function Home({ onBook }) {
  return (
    <>
      <Hero onBook={onBook} />
      <QuickStrip onBook={onBook} />

      <DepartmentsSection />

      <AboutSection />

      <TheatreSection onBook={onBook} />

      <DoctorsSection onBook={onBook} />

      <FacilitiesSection />

      <Section tone="mist">
        <Testimonials />
      </Section>

      <LocationSection />
    </>
  );
}
