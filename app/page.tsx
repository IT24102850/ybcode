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
import ScrollRail from "@/components/ScrollRail";

export default function Home() {
  return (
    <>
      <Nav />
      <ScrollRail />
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
    </>
  );
}
