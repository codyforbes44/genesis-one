import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { MembershipTiers } from "@/components/MembershipTiers";
import { AccessForm } from "@/components/AccessForm";
import { ParticleField } from "@/components/ParticleField";

const Membership = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ParticleField />
      <Header />
      <div className="pt-16">
        <MembershipTiers />
        <AccessForm />
      </div>
      <Footer />
    </div>
  );
};

export default Membership;
