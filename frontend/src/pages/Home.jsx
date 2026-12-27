import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import AboutAccordion from "@/components/AboutAccordion";
import Programs from "@/components/Programs";
import ImpactBand from "@/components/ImpactBand";
import SupportSection from "@/components/SupportSection";
import Stories from "@/components/Stories";
import DonateSection from "@/components/DonateSection";
import VolunteerContact from "@/components/VolunteerContact";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="top" className="relative">
      <Nav />
      <Hero />
      <Marquee />
      <AboutAccordion />
      <Programs />
      <ImpactBand />
      <SupportSection />
      <Stories />
      <DonateSection />
      <VolunteerContact />
      <Footer />
    </main>
  );
}
