import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/sections/Hero";
import Objektai from "@/app/components/sections/Objektai";
import ApieMusSection from "@/app/components/sections/ApieMusSection";
import Privalumai from "@/app/components/sections/Privalumai";
import Testimonials from "@/app/components/sections/Testimonials";
import FAQ from "@/app/components/sections/FAQ";
import CTABanner from "@/app/components/sections/CTABanner";
import Contact from "@/app/components/sections/Contact";
import MapSection from "@/app/components/sections/MapSection";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Objektai />
        <ApieMusSection />
        <Privalumai />
        <Testimonials />
        <FAQ />
        <CTABanner />
        <Contact />
        <MapSection />
      </main>
      <Footer />
    </>
  );
}
