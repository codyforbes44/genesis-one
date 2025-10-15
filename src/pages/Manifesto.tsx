import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { ManifestoSection } from "@/components/ManifestoSection";
import { ParticleField } from "@/components/ParticleField";

const Manifesto = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ParticleField />
      <Header />
      <div className="pt-16">
        <ManifestoSection />
      </div>
      <Footer />
    </div>
  );
};

export default Manifesto;
