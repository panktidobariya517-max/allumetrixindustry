import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import BrandSection from "@/components/BrandSection";
import ImportSection from "@/components/ImportSection";
import ExportSection from "@/components/ExportSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import { SliderProvider } from "@/contexts/SliderContext";

export default function Home() {
  return (
    <SliderProvider>
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-16">
          <HeroSlider />
          <BrandSection />
          <ImportSection />
          <ExportSection />
          <ServicesSection />
          <AboutSection />
          <Footer />
        </div>
      </div>
    </SliderProvider>
  );
}