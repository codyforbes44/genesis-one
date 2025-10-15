import { Button } from "@/components/ui/button";
import { ChevronDown, Crown, TrendingUp, Shield, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const HeroSection = () => {
  const scrollToAccess = () => {
    document.getElementById('access-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(45_90%_60%/0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,hsl(220_85%_65%/0.15),transparent_50%)]" />
      <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(hsl(200 15% 80% / 0.02) 1px, transparent 1px), linear-gradient(90deg, hsl(200 15% 80% / 0.02) 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
      
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8 animate-fade-in">
          {/* Elite Status Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 border-secondary/40 bg-secondary/5 backdrop-blur-sm shadow-[0_0_30px_rgba(255,215,0,0.2)]">
            <Crown className="w-5 h-5 text-secondary" />
            <span className="text-sm font-semibold tracking-wider text-secondary uppercase">Ultra High Net Worth Members Only</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-7xl md:text-9xl font-bold tracking-tight leading-none">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                GENESIS ONE
              </span>
            </h1>
            <p className="text-3xl md:text-4xl font-light text-primary/90">
              The Elite Investor Network
            </p>
          </div>

          {/* Value Proposition */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Join the world's most exclusive blockchain investment syndicate. 
            <span className="text-secondary font-semibold"> $2.8B+ in collective AUM</span>. 
            <span className="text-success font-semibold"> 347% average annual returns</span>.
          </p>

          {/* Key Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto pt-8">
            {[
              { icon: TrendingUp, label: "Early-Stage Alpha", value: "Pre-public access" },
              { icon: Shield, label: "Institutional Grade", value: "Vetted opportunities" },
              { icon: Zap, label: "24/7 Intelligence", value: "AI-powered insights" }
            ].map((benefit, i) => (
              <div key={i} className="p-6 rounded-xl border border-primary/20 bg-card/50 backdrop-blur-sm hover:border-secondary/50 transition-all group">
                <benefit.icon className="w-8 h-8 text-secondary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-sm font-semibold text-foreground mb-1">{benefit.label}</div>
                <div className="text-xs text-muted-foreground">{benefit.value}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button
              size="lg"
              onClick={scrollToAccess}
              className="bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 text-secondary-foreground font-bold px-10 py-7 text-lg shadow-[0_0_40px_rgba(255,215,0,0.3)] hover:shadow-[0_0_60px_rgba(255,215,0,0.5)] transition-all duration-300 border-2 border-secondary/20"
            >
              <Crown className="w-5 h-5 mr-2" />
              Apply for Membership
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary/50 text-primary hover:bg-primary/10 hover:border-primary font-semibold px-10 py-7 text-lg backdrop-blur-sm"
              onClick={() => document.getElementById('manifesto')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Investment Thesis
            </Button>
          </div>

          {/* Social Proof */}
          <div className="pt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span>127 Active Members</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span>$50M+ Min Portfolio</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>23 Unicorn Exits</span>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="pt-16 animate-bounce">
            <ChevronDown className="w-8 h-8 text-secondary mx-auto" />
          </div>
        </div>
      </div>

      {/* Decorative Premium Elements */}
      <div className="absolute top-20 left-10 w-40 h-40 border-2 border-secondary/20 rounded-lg rotate-12 animate-pulse" style={{ boxShadow: 'var(--glow-gold)' }} />
      <div className="absolute bottom-32 right-16 w-32 h-32 border-2 border-primary/20 rounded-lg -rotate-12 animate-pulse" style={{ animationDelay: '1s', boxShadow: 'var(--glow-platinum)' }} />
    </section>
  );
};
