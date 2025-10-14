import { Check, Zap, Crown, Infinity } from "lucide-react";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Initiate",
    icon: Zap,
    price: "Access Level 1",
    description: "Begin your journey into the cryptographic revolution",
    features: [
      "Access to Genesis Library",
      "Community Forum Access",
      "Monthly Insights Newsletter",
      "Basic Educational Resources",
      "Network Member Directory"
    ],
    gradient: "from-primary/20 to-accent/20",
    borderGlow: "primary"
  },
  {
    name: "Pioneer",
    icon: Crown,
    price: "Access Level 2",
    description: "For those ready to shape the future",
    features: [
      "Everything in Initiate",
      "Private Discussion Channels",
      "Early Project Access",
      "Quarterly Virtual Summits",
      "Mentorship Opportunities",
      "Code Repository Access",
      "Research Paper Database"
    ],
    gradient: "from-secondary/20 to-primary/20",
    borderGlow: "secondary",
    featured: true
  },
  {
    name: "Architect",
    icon: Infinity,
    price: "Access Level 3",
    description: "Elite status for the builders of tomorrow",
    features: [
      "Everything in Pioneer",
      "Founding Member Status",
      "Direct Leadership Access",
      "Private Investment Rounds",
      "Exclusive Events & Retreats",
      "Voting Rights on Initiatives",
      "Custom Project Incubation",
      "Lifetime Legacy Membership"
    ],
    gradient: "from-accent/20 to-secondary/20",
    borderGlow: "accent"
  }
];

export const MembershipTiers = () => {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Access Levels
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose your path in the Genesis One ecosystem
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border ${
                tier.featured ? 'border-secondary/50 scale-105' : 'border-primary/20'
              } bg-card/50 backdrop-blur-sm hover:border-${tier.borderGlow}/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,255,229,0.15)] animate-fade-in group`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {tier.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-bold">
                  RECOMMENDED
                </div>
              )}

              <div className={`absolute inset-0 bg-gradient-to-br ${tier.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-xl bg-${tier.borderGlow}/10 flex items-center justify-center mb-6`}>
                  <tier.icon className={`w-8 h-8 text-${tier.borderGlow}`} />
                </div>

                <h3 className="text-3xl font-bold mb-2 text-foreground">
                  {tier.name}
                </h3>

                <p className="text-lg font-mono text-primary mb-4">
                  {tier.price}
                </p>

                <p className="text-muted-foreground mb-8">
                  {tier.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full ${
                    tier.featured
                      ? 'bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-[0_0_30px_rgba(247,147,26,0.3)]'
                      : 'bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30'
                  } font-semibold py-6`}
                  onClick={() => document.getElementById('access-form')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Request {tier.name} Access
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
