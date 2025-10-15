import Navbar from "@/components/Navbar";
import ImportSection from "@/components/ImportSection";
import Footer from "@/components/Footer";

export default function ImportPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-16">
        <ImportSection />
        <Footer />
      </div>
    </div>
  );
}