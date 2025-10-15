import { Check, Zap, Crown, Gem, Star, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScarcityIndicator } from "@/components/ScarcityIndicator";

const tiers = [
  {
    name: "Initiate",
    icon: Zap,
    price: "$25,000",
    period: "annual",
    roi: "150-200%",
    description: "Premium access for emerging investors",
    features: [
      "Curated deal flow ($1M-$10M rounds)",
      "Quarterly investment reports",
      "Private Discord community",
      "Monthly market intelligence briefings",
      "Genesis Library full access",
      "Trading bot infrastructure",
      "Token launch platform access"
    ],
    gradient: "from-accent/20 to-primary/20",
    borderColor: "accent",
    minInvestment: "$50K minimum portfolio"
  },
  {
    name: "Pioneer",
    icon: Crown,
    price: "$100,000",
    period: "annual",
    roi: "300-400%",
    description: "For serious institutional allocators",
    features: [
      "Everything in Initiate",
      "Seed & pre-seed deal access",
      "Direct founder introductions",
      "AI-powered portfolio analytics",
      "Weekly alpha calls with partners",
      "Priority allocation in launches",
      "Personalized investment thesis",
      "Quarterly in-person summits",
      "Co-investment opportunities"
    ],
    gradient: "from-secondary/30 to-accent/20",
    borderColor: "secondary",
    featured: true,
    minInvestment: "$500K minimum portfolio"
  },
  {
    name: "Architect",
    icon: Gem,
    price: "$500,000",
    period: "annual",
    roi: "500%+",
    description: "Ultra-exclusive founding circle",
    features: [
      "Everything in Pioneer",
      "Lead LP status in fund vehicles",
      "Board observer rights (select deals)",
      "Direct line to founding partners",
      "Bespoke deal structuring",
      "Token generation event (TGE) advisory",
      "Private jet summit retreats",
      "Lifetime legacy membership",
      "Custom SPV creation rights",
      "Pro-rata rights protection",
      "Strategic advisory council seat"
    ],
    gradient: "from-primary/30 to-secondary/30",
    borderColor: "primary",
    minInvestment: "$10M minimum portfolio",
    badge: "LIMITED: 25 SEATS"
  }
];

export const MembershipTiers = () => {
  return (
    <section className="py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(45_90%_60%/0.05),transparent_70%)]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-fade-in">
          <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-secondary/10 text-secondary border-secondary/30">
            <Star className="w-4 h-4 mr-2" />
            MEMBERSHIP TIERS
          </Badge>
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Choose Your Access Level
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Each tier unlocks exponentially higher returns and exclusive opportunities
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-3xl border-2 ${
                tier.featured 
                  ? 'border-secondary/50 lg:scale-110 shadow-[0_0_50px_rgba(255,215,0,0.2)]' 
                  : 'border-primary/20 shadow-[0_0_30px_rgba(200,220,240,0.1)]'
              } bg-card/80 backdrop-blur-xl hover:border-${tier.borderColor}/60 transition-all duration-500 animate-fade-in group`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground rounded-full text-xs font-bold shadow-[0_0_30px_rgba(255,215,0,0.4)]">
                  {tier.badge}
                </div>
              )}

              {tier.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground rounded-full text-sm font-bold shadow-[0_0_30px_rgba(255,215,0,0.4)]">
                  MOST POPULAR
                </div>
              )}

              <div className={`absolute inset-0 bg-gradient-to-br ${tier.gradient} rounded-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-500`} />
              
              <div className="relative z-10 space-y-6">
                {/* Header */}
                <div className="space-y-4">
                  <div className={`w-20 h-20 rounded-2xl bg-${tier.borderColor}/10 border-2 border-${tier.borderColor}/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(255,215,0,0.2)]`}>
                    <tier.icon className={`w-10 h-10 text-${tier.borderColor}`} />
                  </div>

                  <div>
                    <h3 className="text-3xl font-bold text-foreground mb-2">
                      {tier.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {tier.description}
                    </p>
                  </div>
                </div>

                {/* Pricing */}
                <div className="space-y-2 py-6 border-y border-primary/20">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-secondary">
                      {tier.price}
                    </span>
                    <span className="text-muted-foreground">/{tier.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="w-4 h-4 text-success" />
                    <span className="text-success font-semibold">
                      Target ROI: {tier.roi}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground pt-2">
                    {tier.minInvestment}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-success" />
                      </div>
                      <span className="text-sm text-muted-foreground leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Scarcity Indicator */}
                <ScarcityIndicator tier={tier.name} />

                {/* CTA */}
                <Button
                  className={`w-full ${
                    tier.featured
                      ? 'bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 text-secondary-foreground shadow-[0_0_30px_rgba(255,215,0,0.3)] border-2 border-secondary/20'
                      : 'bg-primary/10 hover:bg-primary/20 text-primary border-2 border-primary/30'
                  } font-bold py-6 text-base`}
                  onClick={() => document.getElementById('access-form')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Apply for {tier.name}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-20 text-center space-y-6">
          <p className="text-sm text-muted-foreground uppercase tracking-wider">
            Backed by industry leaders
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground/60">
            <span className="font-semibold">a16z Network</span>
            <span>•</span>
            <span className="font-semibold">Sequoia Alumni</span>
            <span>•</span>
            <span className="font-semibold">Y Combinator</span>
            <span>•</span>
            <span className="font-semibold">Paradigm</span>
          </div>
        </div>
      </div>
    </section>
  );
};
