import Navigation from "@/app/components/Navigation";
import Hero from "@/app/sections/Hero";
import TrustBar from "@/app/sections/TrustBar";
import Services from "@/app/sections/Services";
import NRIBanner from "@/app/sections/NRIBanner";
import ClientPortal from "@/app/sections/ClientPortal";
import Reviews from "@/app/sections/Reviews";
import Contact from "@/app/sections/Contact";
import Footer from "@/app/sections/Footer";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import ScrollReveal from "@/app/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <NRIBanner />
        <ClientPortal />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ScrollReveal />
    </>
  );
}
