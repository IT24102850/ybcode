import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import LogosMarquee from "@/components/LogosMarquee";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Work from "@/components/Work";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import BackToTopButton from "@/components/BackToTopButton";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LogosMarquee />
        <Services />
        <Process />
        <Work />
        <Stats />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <div className="fixed bottom-4 right-4 z-[1000] flex flex-col items-center gap-4 md:bottom-6 md:right-6">
        <BackToTopButton />
        <FloatingWhatsAppButton />
      </div>
    </>
  );
}