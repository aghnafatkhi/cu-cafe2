import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedDishes from "@/components/FeaturedDishes";
import MenuHighlights from "@/components/MenuHighlights";
import Facilities from "@/components/Facilities";
import Testimonials from "@/components/Testimonials";
import LocationContact from "@/components/LocationContact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="min-h-screen bg-warm-white text-ink-black selection:bg-charcoal selection:text-pure-white">
      <Navbar />
      <Hero />
      <About />
      <FeaturedDishes />
      <MenuHighlights />
      <Facilities />
      <Testimonials />
      <LocationContact />
      <Footer />
    </main>
  );
}
