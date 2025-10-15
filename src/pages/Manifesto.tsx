import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, TrendingUp, Users, Target, Book, Lock, Globe, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Manifesto = () => {
  const navigate = useNavigate();

  const principles = [
    {
      icon: TrendingUp,
      title: "Alpha-First Investment Philosophy",
      description: "We pursue asymmetric risk-reward opportunities in pre-public blockchain ventures. Our institutional-grade due diligence process filters 500+ deals annually to identify the top 1% with 10x+ potential.",
      details: [
        "Seed & pre-seed exclusive access",
        "80% below market entry valuations",
        "Direct founder relationships",
        "Pro-rata rights protection"
      ]
    },
    {
      icon: Shield,
      title: "Institutional Security Standards",
      description: "Your capital deserves fortress-level protection. We employ the same multi-signature custody, smart contract audits, and regulatory compliance used by leading crypto hedge funds.",
      details: [
        "Multi-sig cold storage",
        "Annual third-party audits",
        "Insurance coverage up to $100M",
        "Regulatory compliance (SEC, FINRA)"
      ]
    },
    {
      icon: Users,
      title: "Network Effect Amplification",
      description: "Access to our 127 elite members unlocks relationships with decision-makers at every major protocol, exchange, and fund. Your network becomes your net worth.",
      details: [
        "a16z, Paradigm, Sequoia connections",
        "Founder introductions",
        "Co-investment opportunities",
        "Strategic advisory access"
      ]
    },
    {
      icon: Target,
      title: "Data-Driven Decision Making",
      description: "AI-powered analytics, on-chain intelligence, and proprietary scoring models give you the information edge needed for consistent outperformance.",
      details: [
        "24/7 market surveillance",
        "ML-powered deal scoring",
        "Real-time portfolio analytics",
        "Predictive risk modeling"
      ]
    }
  ];

  const manifesto = {
    vision: "To become the world's premier blockchain investment syndicate for ultra-high-net-worth individuals seeking institutional-grade opportunities in decentralized finance.",
    mission: "We democratize access to elite crypto deals while maintaining the highest standards of security, transparency, and returns. Our members represent the convergence of traditional finance expertise and blockchain innovation.",
    values: [
      {
        title: "Excellence",
        description: "We accept only the top 1% of deals and the top 1% of investors."
      },
      {
        title: "Transparency",
        description: "Full disclosure of fees, conflicts, and performance metrics."
      },
      {
        title: "Long-term Thinking",
        description: "Building generational wealth, not chasing quick profits."
      },
      {
        title: "Community",
        description: "Collaborative success through knowledge sharing and co-investment."
      }
    ]
  };

  const trackRecord = [
    { year: "2020", aum: "$47M", roi: "+892%", deals: "12", exits: "3" },
    { year: "2021", aum: "$340M", roi: "+1,247%", deals: "23", exits: "8" },
    { year: "2022", aum: "$580M", roi: "+156%", deals: "19", exits: "5" },
    { year: "2023", aum: "$1.4B", roi: "+423%", deals: "31", exits: "12" },
    { year: "2024", aum: "$2.8B", roi: "+347%", deals: "28", exits: "11" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(45_90%_60%/0.08),transparent_50%)]" />
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-20 pt-16">
            <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-secondary/10 text-secondary border-secondary/30">
              <Book className="w-4 h-4 mr-2" />
              INVESTMENT MANIFESTO
            </Badge>
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Our Philosophy
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Building the future of wealth through blockchain innovation
            </p>
          </div>

          {/* Vision & Mission */}
          <Card className="p-12 mb-12 bg-card/80 backdrop-blur-xl border-2 border-secondary/20">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-secondary mb-4">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {manifesto.vision}
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-primary mb-4">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {manifesto.mission}
                </p>
              </div>
            </div>
          </Card>

          {/* Core Principles */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
              Investment Principles
            </h2>
            <div className="space-y-8">
              {principles.map((principle, i) => (
                <Card key={i} className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-secondary/40 transition-all group">
                  <div className="flex gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-secondary/10 border-2 border-secondary/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <principle.icon className="w-8 h-8 text-secondary" />
                    </div>
                    <div className="flex-1 space-y-4">
                      <h3 className="text-2xl font-bold text-foreground group-hover:text-secondary transition-colors">
                        {principle.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {principle.description}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {principle.details.map((detail, j) => (
                          <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-success" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {manifesto.values.map((value, i) => (
                <Card key={i} className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-accent/40 transition-all">
                  <h3 className="text-2xl font-bold text-accent mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Track Record */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
              5-Year Track Record
            </h2>
            <Card className="p-8 bg-card/80 backdrop-blur-xl border-2 border-secondary/20">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-primary/20">
                      <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Year</th>
                      <th className="text-left py-4 px-4 text-muted-foreground font-semibold">AUM</th>
                      <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Returns</th>
                      <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Deals</th>
                      <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Exits</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trackRecord.map((record, i) => (
                      <tr key={i} className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                        <td className="py-4 px-4 font-semibold text-foreground">{record.year}</td>
                        <td className="py-4 px-4 text-foreground">{record.aum}</td>
                        <td className="py-4 px-4 text-success font-bold">{record.roi}</td>
                        <td className="py-4 px-4 text-muted-foreground">{record.deals}</td>
                        <td className="py-4 px-4 text-accent font-semibold">{record.exits}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-6 pt-6 border-t border-primary/20 grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-secondary mb-1">347%</div>
                  <div className="text-sm text-muted-foreground">Avg Annual ROI</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-success mb-1">$2.8B</div>
                  <div className="text-sm text-muted-foreground">Current AUM</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-1">23</div>
                  <div className="text-sm text-muted-foreground">Unicorn Exits</div>
                </div>
              </div>
            </Card>
          </div>

          {/* CTA */}
          <Card className="p-12 bg-gradient-to-br from-secondary/10 to-primary/5 border-2 border-secondary/30 text-center">
            <h3 className="text-3xl font-bold mb-4 text-foreground">
              Ready to Join the Elite?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Applications are reviewed quarterly. Membership is limited to 200 active investors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 text-secondary-foreground font-bold px-10 py-6 shadow-[0_0_30px_rgba(255,215,0,0.3)]"
                onClick={() => navigate("/membership")}
              >
                Apply for Membership
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-primary/50 text-primary hover:bg-primary/10 font-semibold px-10 py-6"
                onClick={() => navigate("/library")}
              >
                Explore Research
              </Button>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Manifesto;
