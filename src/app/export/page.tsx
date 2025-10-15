import Navbar from "@/components/Navbar";
import ExportSection from "@/components/ExportSection";
import Footer from "@/components/Footer";

export default function ExportPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-16">
        <ExportSection />
        <Footer />
      </div>
    </div>
  );
}