import { ParticleField } from "@/components/ParticleField";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { NetworkStatus } from "@/components/NetworkStatus";
import { MembershipTiers } from "@/components/MembershipTiers";
import { AccessForm } from "@/components/AccessForm";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ParticleField />
      <HeroSection />
      <NetworkStatus />
      <ManifestoSection />
      <MembershipTiers />
      <AccessForm />
      <Footer />
    </div>
  );
};

export default Index;
