import { Button } from "@/components/ui/button";
import { ChevronDown, Lock, Sparkles } from "lucide-react";

export const HeroSection = () => {
  const scrollToAccess = () => {
    document.getElementById('access-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center cyber-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-0" />
      
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="animate-fade-in space-y-8">
          {/* Glowing Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm glow-pulse">
            <Lock className="w-4 h-4 text-primary" />
            <span className="text-sm font-mono text-primary">CLASSIFIED ACCESS</span>
            <Sparkles className="w-4 h-4 text-secondary" />
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-shimmer">
              GENESIS ONE
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-2xl md:text-3xl text-muted-foreground max-w-3xl mx-auto font-light">
            The Secret Society of{' '}
            <span className="text-primary font-mono">Satoshi's Vision</span>
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground/80 max-w-2xl mx-auto leading-relaxed">
            Where cryptographic pioneers gather. Where decentralization thrives. 
            Where the future of digital sovereignty is being written.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button
              size="lg"
              onClick={scrollToAccess}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg shadow-[0_0_30px_rgba(0,255,229,0.3)] hover:shadow-[0_0_50px_rgba(0,255,229,0.5)] transition-all duration-300"
            >
              Request Access
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-secondary/50 text-secondary hover:bg-secondary/10 hover:border-secondary font-semibold px-8 py-6 text-lg backdrop-blur-sm"
              onClick={() => document.getElementById('manifesto')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Read the Manifesto
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="pt-16 animate-bounce">
            <ChevronDown className="w-8 h-8 text-primary mx-auto opacity-50" />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-primary/20 rounded-lg rotate-12 animate-pulse-slow" />
      <div className="absolute bottom-32 right-16 w-24 h-24 border border-secondary/20 rounded-lg -rotate-12 animate-pulse-slow" style={{ animationDelay: '1s' }} />
    </section>
  );
};
