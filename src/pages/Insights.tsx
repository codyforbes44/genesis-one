import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, DollarSign, Target, Brain, AlertCircle, ChevronRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Insights = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  if (!user) return null;

  const marketInsights = [
    {
      type: "Market Alert",
      title: "BTC Whale Accumulation Pattern Detected",
      description: "On-chain analysis shows wallets holding 1,000+ BTC increased positions by 12.3% in the last 72 hours. Historical data suggests 78% probability of 15-20% upward movement within 14 days.",
      impact: "High",
      timeframe: "2 weeks",
      confidence: "87%",
      icon: AlertCircle,
      color: "secondary"
    },
    {
      type: "Investment Opportunity",
      title: "Layer 2 Scaling Solution - Pre-Seed Round",
      description: "Elite deal flow: $8M round at $40M valuation. Team includes 2 Ethereum Foundation alumni. Already processing 50K TPS on testnet. Expected TGE in Q3 2026.",
      impact: "Critical",
      timeframe: "72 hours",
      confidence: "92%",
      icon: Target,
      color: "success"
    },
    {
      type: "Portfolio Strategy",
      title: "Diversification Recommendation: DeFi Yield",
      description: "Current portfolio shows 78% allocation to large-cap tokens. AI model suggests rebalancing 15% into institutional-grade DeFi protocols with 45-60% APY opportunities.",
      impact: "Medium",
      timeframe: "30 days",
      confidence: "81%",
      icon: DollarSign,
      color: "accent"
    },
    {
      type: "AI Analysis",
      title: "Correlation Pattern: Macro Economic Indicators",
      description: "ML models detected inverse correlation (r=-0.76) between 10-year Treasury yields and BTC dominance. Federal Reserve meeting next week may trigger volatility window.",
      impact: "High",
      timeframe: "7 days",
      confidence: "79%",
      icon: Brain,
      color: "primary"
    }
  ];

  const portfolioMetrics = [
    { label: "Total Portfolio Value", value: "$12.4M", change: "+23.7%", period: "30d" },
    { label: "Realized Gains (YTD)", value: "$4.2M", change: "+347%", period: "YTD" },
    { label: "Active Positions", value: "23", change: "+5", period: "30d" },
    { label: "Sharpe Ratio", value: "2.8", change: "+0.4", period: "90d" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(45_90%_60%/0.08),transparent_50%)]" />
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 border-2 border-secondary/30 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Investment Intelligence
                </h1>
                <p className="text-muted-foreground">
                  AI-powered insights and institutional-grade market analysis
                </p>
              </div>
            </div>
          </div>

          {/* Portfolio Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {portfolioMetrics.map((metric, i) => (
              <Card key={i} className="p-6 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-secondary/40 transition-all group">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-3xl font-bold text-foreground group-hover:text-secondary transition-colors">
                    {metric.value}
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-success font-semibold">{metric.change}</span>
                    <span className="text-muted-foreground">{metric.period}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Market Insights */}
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                Live Intelligence Feed
              </h2>
              <Badge className="px-4 py-2 bg-success/10 text-success border-success/30">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse mr-2" />
                Real-time
              </Badge>
            </div>

            {marketInsights.map((insight, i) => (
              <Card 
                key={i} 
                className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-secondary/40 transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,215,0,0.1)] group cursor-pointer"
              >
                <div className="flex items-start gap-6">
                  <div className={`w-16 h-16 rounded-2xl bg-${insight.color}/10 border-2 border-${insight.color}/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <insight.icon className={`w-8 h-8 text-${insight.color}`} />
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className="text-xs font-semibold">
                            {insight.type}
                          </Badge>
                          <Badge 
                            className={`text-xs font-semibold ${
                              insight.impact === 'Critical' ? 'bg-destructive/10 text-destructive border-destructive/30' :
                              insight.impact === 'High' ? 'bg-secondary/10 text-secondary border-secondary/30' :
                              'bg-accent/10 text-accent border-accent/30'
                            }`}
                          >
                            {insight.impact} Impact
                          </Badge>
                        </div>
                        <h3 className="text-xl font-bold text-foreground group-hover:text-secondary transition-colors">
                          {insight.title}
                        </h3>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-secondary group-hover:translate-x-1 transition-all" />
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                      {insight.description}
                    </p>

                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Timeframe:</span>
                        <span className="text-foreground font-semibold">{insight.timeframe}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Confidence:</span>
                        <span className="text-success font-semibold">{insight.confidence}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <Card className="mt-12 p-12 bg-gradient-to-br from-secondary/10 to-primary/5 border-2 border-secondary/30 text-center">
            <h3 className="text-3xl font-bold mb-4 text-foreground">
              Upgrade to Pioneer for Advanced Analytics
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get personalized portfolio optimization, real-time deal flow alerts, and direct access to our investment team
            </p>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 text-secondary-foreground font-bold px-10 py-6 shadow-[0_0_30px_rgba(255,215,0,0.3)]"
              onClick={() => navigate("/membership")}
            >
              Upgrade Membership
            </Button>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Insights;
