import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { ParticleField } from "@/components/ParticleField";
import { SampleDownload } from "@/components/community/SampleDownload";
import { NewsletterSignup } from "@/components/community/NewsletterSignup";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";

const Community = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ParticleField />
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-6 px-6 py-2">
              <Users className="w-4 h-4 mr-2" />
              Community Preview
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Experience Our Community
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get a preview of the exclusive content, insights, and network available to members
            </p>
          </div>
        </div>

        <SampleDownload />
        <TestimonialsSection />
        <NewsletterSignup />
      </main>

      <Footer />
    </div>
  );
};

export default Community;
