import { ParticleField } from "@/components/ParticleField";
import { HeroSection } from "@/components/HeroSection";
import { NetworkStatus } from "@/components/NetworkStatus";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";

const Home = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ParticleField />
      <Header />
      <div className="pt-16">
        <HeroSection />
        <NetworkStatus />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
