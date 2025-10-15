import { ParticleField } from "@/components/ParticleField";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { MembershipTiers } from "@/components/MembershipTiers";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { AccessForm } from "@/components/AccessForm";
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
        <ManifestoSection />
        <MembershipTiers />
        <TestimonialsSection />
        <NetworkStatus />
        <div id="access-form" className="py-20">
          <AccessForm />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
