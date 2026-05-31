import FeaturesSection from "@/components/FeaturesSection";
import FlightTicketsSection from "@/components/FlightTicketsSection";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import TimelineSection from "@/components/TimelineSection";

export default function LocalePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <FlightTicketsSection />
      <TimelineSection />
    </main>
  );
}
