import IntroSequence from "@/components/IntroSequence";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import FeaturedWork from "@/components/FeaturedWork";
import ProcessSection from "@/components/ProcessSection";
import StatsSection from "@/components/StatsSection";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <IntroSequence>
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <FeaturedWork />
        <ProcessSection />
        <StatsSection />
        <ContactCTA />
      </main>
      <Footer />
    </IntroSequence>
  );
}
