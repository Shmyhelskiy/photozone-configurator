import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import CalculatorPlaceholder from "@/components/CalculatorPlaceholder";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <CalculatorPlaceholder />
      <ContactUs />
      <Footer />
    </main>
  );
}
