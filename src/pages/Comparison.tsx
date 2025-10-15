import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { ParticleField } from "@/components/ParticleField";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X, TrendingUp, Users, Lock, Zap, Target, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const Comparison = () => {
  const comparisonData = [
    {
      category: "Access & Entry",
      items: [
        { feature: "Minimum Investment", genesis: "$50K", tradVC: "$250K+", cryptoHF: "$100K+", angelNet: "$25K" },
        { feature: "Application Process", genesis: "48-72 hours", tradVC: "3-6 months", cryptoHF: "2-4 weeks", angelNet: "1-2 weeks" },
        { feature: "Accreditation Required", genesis: true, tradVC: true, cryptoHF: true, angelNet: true },
        { feature: "Lock-up Period", genesis: "None", tradVC: "7-10 years", cryptoHF: "1-2 years", angelNet: "5-7 years" },
      ]
    },
    {
      category: "Deal Flow & Selection",
      items: [
        { feature: "Annual Deal Flow", genesis: "500+ deals/year", tradVC: "50-100", cryptoHF: "N/A", angelNet: "100-200" },
        { feature: "Pre-Seed Access", genesis: true, tradVC: false, cryptoHF: false, angelNet: true },
        { feature: "Token Launches", genesis: true, tradVC: false, cryptoHF: true, angelNet: false },
        { feature: "Co-Investment Rights", genesis: true, tradVC: false, cryptoHF: false, angelNet: true },
      ]
    },
    {
      category: "Returns & Performance",
      items: [
        { feature: "Target Annual ROI", genesis: "150-650%", tradVC: "25-40%", cryptoHF: "50-150%", angelNet: "30-100%" },
        { feature: "Liquidity Events", genesis: "6-18 months", tradVC: "7-10 years", cryptoHF: "Variable", angelNet: "5-10 years" },
        { feature: "Portfolio Diversification", genesis: "20-50 positions", tradVC: "10-15", cryptoHF: "30-100", angelNet: "10-30" },
        { feature: "Track Record (3yr)", genesis: "384% avg", tradVC: "18% avg", cryptoHF: "127% avg", angelNet: "45% avg" },
      ]
    },
    {
      category: "Fees & Costs",
      items: [
        { feature: "Management Fee", genesis: "Annual fixed", tradVC: "2% AUM", cryptoHF: "2% AUM", angelNet: "Membership" },
        { feature: "Performance Fee", genesis: "Included", tradVC: "20% carry", cryptoHF: "20% carry", angelNet: "Varies" },
        { feature: "Hidden Costs", genesis: false, tradVC: true, cryptoHF: true, angelNet: true },
        { feature: "Total Cost (est.)", genesis: "$25K-500K/yr", tradVC: "~$100K+", cryptoHF: "~$75K+", angelNet: "~$40K+" },
      ]
    },
    {
      category: "Services & Support",
      items: [
        { feature: "AI-Powered Analytics", genesis: true, tradVC: false, cryptoHF: false, angelNet: false },
        { feature: "Trading Infrastructure", genesis: true, tradVC: false, cryptoHF: true, angelNet: false },
        { feature: "Research Reports", genesis: "Weekly", tradVC: "Quarterly", cryptoHF: "Monthly", angelNet: "Monthly" },
        { feature: "Direct Founder Access", genesis: true, tradVC: false, cryptoHF: false, angelNet: true },
      ]
    }
  ];

  const advantages = [
    {
      icon: TrendingUp,
      title: "Superior Returns",
      description: "384% average 3-year returns vs. 18% traditional VC",
      metric: "21x better"
    },
    {
      icon: Zap,
      title: "Faster Liquidity",
      description: "6-18 month exit timelines vs. 7-10 year lockups",
      metric: "10x faster"
    },
    {
      icon: Users,
      title: "Exclusive Network",
      description: "Direct access to 1,365+ elite crypto investors",
      metric: "1,365+ members"
    },
    {
      icon: Lock,
      title: "No Lock-ups",
      description: "Exit positions at will, unlike traditional funds",
      metric: "0 days locked"
    },
    {
      icon: Target,
      title: "Curated Deal Flow",
      description: "500+ vetted opportunities annually from top-tier sources",
      metric: "500+ deals/yr"
    },
    {
      icon: Shield,
      title: "Institutional Security",
      description: "$100M insurance coverage + multi-sig custody",
      metric: "$100M insured"
    }
  ];

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ParticleField />
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="text-center mb-16">
            <Badge className="mb-6 px-6 py-2">
              Competitive Analysis
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Why רֵאשִׁית אֶחָד?
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              See how we compare to traditional VC funds, crypto hedge funds, and angel networks
            </p>
          </div>

          {/* Key Advantages Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {advantages.map((advantage, index) => {
              const Icon = advantage.icon;
              return (
                <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{advantage.title}</CardTitle>
                    <Badge variant="secondary" className="w-fit mt-2">
                      {advantage.metric}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{advantage.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Detailed Comparison Tables */}
          <div className="space-y-12">
            {comparisonData.map((section, sectionIndex) => (
              <Card key={sectionIndex} className="border-primary/20 overflow-hidden">
                <CardHeader className="bg-primary/5">
                  <CardTitle className="text-2xl">{section.category}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="text-left p-4 font-semibold">Feature</th>
                          <th className="text-center p-4 font-semibold text-primary">רֵאשִׁית אֶחָד</th>
                          <th className="text-center p-4 font-semibold text-muted-foreground">Traditional VC</th>
                          <th className="text-center p-4 font-semibold text-muted-foreground">Crypto Hedge Funds</th>
                          <th className="text-center p-4 font-semibold text-muted-foreground">Angel Networks</th>
                        </tr>
                      </thead>
                      <tbody>
                        {section.items.map((item, itemIndex) => (
                          <tr key={itemIndex} className="border-t border-border/40 hover:bg-muted/30 transition-colors">
                            <td className="p-4 font-medium">{item.feature}</td>
                            <td className="p-4 text-center">
                              {typeof item.genesis === 'boolean' ? (
                                item.genesis ? (
                                  <Check className="w-5 h-5 text-green-500 mx-auto" />
                                ) : (
                                  <X className="w-5 h-5 text-muted-foreground mx-auto" />
                                )
                              ) : (
                                <span className="font-semibold text-primary">{item.genesis}</span>
                              )}
                            </td>
                            <td className="p-4 text-center">
                              {typeof item.tradVC === 'boolean' ? (
                                item.tradVC ? (
                                  <Check className="w-5 h-5 text-green-500 mx-auto" />
                                ) : (
                                  <X className="w-5 h-5 text-muted-foreground mx-auto" />
                                )
                              ) : (
                                <span className="text-muted-foreground">{item.tradVC}</span>
                              )}
                            </td>
                            <td className="p-4 text-center">
                              {typeof item.cryptoHF === 'boolean' ? (
                                item.cryptoHF ? (
                                  <Check className="w-5 h-5 text-green-500 mx-auto" />
                                ) : (
                                  <X className="w-5 h-5 text-muted-foreground mx-auto" />
                                )
                              ) : (
                                <span className="text-muted-foreground">{item.cryptoHF}</span>
                              )}
                            </td>
                            <td className="p-4 text-center">
                              {typeof item.angelNet === 'boolean' ? (
                                item.angelNet ? (
                                  <Check className="w-5 h-5 text-green-500 mx-auto" />
                                ) : (
                                  <X className="w-5 h-5 text-muted-foreground mx-auto" />
                                )
                              ) : (
                                <span className="text-muted-foreground">{item.angelNet}</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <Card className="mt-20 border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardContent className="p-12 text-center">
              <h3 className="text-3xl font-bold mb-4">Ready to Join the Elite?</h3>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Experience the רֵאשִׁית אֶחָד advantage: superior returns, faster liquidity, and exclusive access.
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                onClick={() => window.location.href = '/#access-form'}
              >
                Apply for Membership
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Comparison;
