import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedDishes from "@/components/FeaturedDishes";
import MenuHighlights from "@/components/MenuHighlights";
import Facilities from "@/components/Facilities";
import Testimonials from "@/components/Testimonials";
import LocationContact from "@/components/LocationContact";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/site";

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: siteConfig.business.name,
    image: siteConfig.ogImage,
    url: siteConfig.url,
    telephone: siteConfig.business.telephone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.business.address.streetAddress,
      addressLocality: siteConfig.business.address.addressLocality,
      addressRegion: siteConfig.business.address.addressRegion,
      postalCode: siteConfig.business.address.postalCode,
      addressCountry: siteConfig.business.address.addressCountry,
    },
    priceRange: "$$",
    servesCuisine: ["Indonesian", "Western", "Japanese", "Italian"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "23:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "08:00",
        closes: "22:00",
      },
    ],
    sameAs: [siteConfig.links.instagram],
    hasMap: siteConfig.links.maps,
  };

  return (
    <main className="min-h-screen bg-warm-white text-ink-black selection:bg-charcoal selection:text-pure-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
