import { Shield, TrendingUp, Users, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const principles = [
  {
    icon: TrendingUp,
    title: "Alpha-First Investment",
    description: "Exclusive access to pre-public rounds with institutional-grade due diligence. Average entry valuation 80% below market.",
    metric: "347% Avg ROI",
    color: "success"
  },
  {
    icon: Shield,
    title: "Institutional Security",
    description: "Multi-sig custody, smart contract audits, and regulatory compliance. Your capital protected by the same infrastructure used by top crypto funds.",
    metric: "$2.8B Secured",
    color: "primary"
  },
  {
    icon: Users,
    title: "Elite Network Effect",
    description: "Connect with founders, VCs, and LPs from a16z, Paradigm, and Sequoia. Direct intros to decision-makers at every major protocol.",
    metric: "127 Members",
    color: "accent"
  },
  {
    icon: Target,
    title: "Data-Driven Edge",
    description: "AI-powered market intelligence, on-chain analytics, and proprietary deal flow scoring. Make decisions with institutional-grade research.",
    metric: "24/7 Analysis",
    color: "secondary"
  }
];

const stats = [
  { label: "Total Deployed", value: "$847M", change: "+124% YoY" },
  { label: "Portfolio Companies", value: "67", change: "23 Unicorns" },
  { label: "Average Exit Multiple", value: "8.3x", change: "Top Quartile" },
  { label: "Win Rate", value: "73%", change: "vs 42% Industry" }
];

export const ManifestoSection = () => {
  return (
    <section id="manifesto" className="py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(145_65%_50%/0.05),transparent_70%)]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-fade-in">
          <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-success/10 text-success border-success/30">
            INVESTMENT THESIS
          </Badge>
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-secondary via-success to-primary bg-clip-text text-transparent">
              Why Genesis One
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            We don't just invest in blockchain—we build the infrastructure for the next generation of wealth creation
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-20">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border-2 border-primary/20 bg-card/50 backdrop-blur-sm hover:border-secondary/40 transition-all group text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-secondary mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
              <div className="text-xs text-success font-semibold">{stat.change}</div>
            </div>
          ))}
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {principles.map((principle, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl border-2 border-primary/20 bg-card/80 backdrop-blur-xl hover:border-secondary/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,215,0,0.15)] animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br from-${principle.color}/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10 space-y-4">
                <div className="flex items-start justify-between">
                  <div className={`w-16 h-16 rounded-2xl bg-${principle.color}/10 border-2 border-${principle.color}/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <principle.icon className={`w-8 h-8 text-${principle.color}`} />
                  </div>
                  <Badge className={`bg-${principle.color}/10 text-${principle.color} border-${principle.color}/30 font-mono font-bold`}>
                    {principle.metric}
                  </Badge>
                </div>

                <h3 className="text-2xl font-bold text-foreground group-hover:text-secondary transition-colors">
                  {principle.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {principle.description}
                </p>
              </div>

              {/* Decorative Corner */}
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-br-lg" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <p className="text-lg text-muted-foreground mb-4">
            <span className="text-secondary font-bold">$50M minimum portfolio</span> · 
            <span className="mx-2">Accredited investors only</span> · 
            <span className="text-primary font-bold">Due diligence required</span>
          </p>
        </div>
      </div>
    </section>
  );
};
