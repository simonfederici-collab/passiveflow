import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BusinessModels from "./components/BusinessModels";
import Features from "./components/Features";
import LeadCapture from "./components/LeadCapture";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950" style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />
      <Hero />
      <BusinessModels />
      <Features />
      <LeadCapture />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
