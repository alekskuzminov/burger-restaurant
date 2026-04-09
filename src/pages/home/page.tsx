import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PositioningSection from "./components/PositioningSection";
import AtmosphereSection from "./components/AtmosphereSection";
import DrinksSection from "./components/DrinksSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />
      <HeroSection />
      <PositioningSection />
      <AtmosphereSection />
      <DrinksSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </main>
  );
}
