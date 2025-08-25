import FeaturedWork from "@/components/featured-work";
import HeroSection from "@/components/hero-section";
import Navigation from "@/components/navigation";
import PerformanceWidget from "@/components/performance-widget";
import TechStack from "@/components/tech-stack";

export default function Home() {
  return (
   <div>
    <Navigation/>
    <main>
      <HeroSection/>
      <TechStack/>
      <PerformanceWidget />
      <FeaturedWork/>
      </main>
   </div>
  );
}
