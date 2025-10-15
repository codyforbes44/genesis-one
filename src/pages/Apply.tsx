import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { ParticleField } from "@/components/ParticleField";
import { MultiStepApplication } from "@/components/application/MultiStepApplication";
import { Badge } from "@/components/ui/badge";
import { Shield } from "lucide-react";

const Apply = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ParticleField />
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-6 px-6 py-2">
              <Shield className="w-4 h-4 mr-2" />
              Secure Application Process
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Apply for Membership
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Complete our multi-stage application to join the most exclusive crypto investment community
            </p>
          </div>

          <MultiStepApplication />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Apply;
