import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Code, GitBranch, Star, Download, ExternalLink, Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

const CodeRepository = () => {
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

  const repositories = [
    {
      name: "genesis-smart-contracts",
      description: "Audited smart contract templates for token launches, vesting, and governance",
      language: "Solidity",
      stars: 1247,
      forks: 423,
      license: "MIT",
      tier: "Pioneer+",
      lastUpdate: "2 days ago"
    },
    {
      name: "defi-yield-optimizer",
      description: "Automated yield farming strategies with risk management",
      language: "Python",
      stars: 892,
      forks: 267,
      license: "Apache 2.0",
      tier: "Architect",
      lastUpdate: "1 week ago"
    },
    {
      name: "blockchain-analytics-toolkit",
      description: "On-chain data analysis tools and trading signals",
      language: "TypeScript",
      stars: 1534,
      forks: 578,
      license: "MIT",
      tier: "Pioneer+",
      lastUpdate: "3 days ago"
    },
    {
      name: "multi-chain-wallet-sdk",
      description: "Unified SDK for interacting with multiple blockchain networks",
      language: "TypeScript",
      stars: 2341,
      forks: 892,
      license: "MIT",
      tier: "All Members",
      lastUpdate: "5 days ago"
    },
    {
      name: "token-vesting-dashboard",
      description: "React dashboard for managing token vesting schedules",
      language: "React",
      stars: 678,
      forks: 234,
      license: "MIT",
      tier: "All Members",
      lastUpdate: "1 week ago"
    },
    {
      name: "dao-governance-framework",
      description: "Complete DAO governance implementation with voting mechanisms",
      language: "Solidity",
      stars: 1123,
      forks: 445,
      license: "GPL-3.0",
      tier: "Architect",
      lastUpdate: "2 weeks ago"
    }
  ];

  const categories = [
    { name: "Smart Contracts", count: 23, icon: Code },
    { name: "Trading Bots", count: 17, icon: GitBranch },
    { name: "Analytics Tools", count: 31, icon: Star },
    { name: "Infrastructure", count: 19, icon: Lock }
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(145_65%_50%/0.05),transparent_70%)]" />
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-12 pt-16">
            <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-success/10 text-success border-success/30">
              <Code className="w-4 h-4 mr-2" />
              CODE REPOSITORY
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-success via-primary to-accent bg-clip-text text-transparent">
              Open Source Tools
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Production-ready code libraries and frameworks built by Genesis One developers
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {categories.map((category, i) => (
              <Card key={i} className="p-6 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-success/40 transition-all group cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-success/10 border border-success/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <category.icon className="w-5 h-5 text-success" />
                  </div>
                  <div className="text-2xl font-bold text-success">{category.count}</div>
                </div>
                <div className="text-sm text-muted-foreground">{category.name}</div>
              </Card>
            ))}
          </div>

          {/* Repositories */}
          <div className="space-y-6 mb-12">
            {repositories.map((repo, i) => (
              <Card key={i} className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-success/40 transition-all group">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h3 className="text-2xl font-bold text-foreground group-hover:text-success transition-colors font-mono">
                            {repo.name}
                          </h3>
                          <Badge variant="outline" className="font-mono text-xs">
                            {repo.language}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">
                          {repo.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-muted-foreground flex-wrap">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        {repo.stars.toLocaleString()} stars
                      </div>
                      <div className="flex items-center gap-1">
                        <GitBranch className="w-4 h-4" />
                        {repo.forks} forks
                      </div>
                      <span>License: {repo.license}</span>
                      <Badge className="bg-secondary/10 text-secondary border-secondary/30 text-xs">
                        {repo.tier}
                      </Badge>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      Last updated: {repo.lastUpdate}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 lg:w-48">
                    <Button className="w-full bg-success hover:bg-success/90">
                      <Download className="w-4 h-4 mr-2" />
                      Clone Repo
                    </Button>
                    <Button variant="outline" className="w-full border-primary/30">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View on GitHub
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <Card className="p-12 bg-gradient-to-br from-success/10 to-primary/5 border-2 border-success/30 text-center">
            <Lock className="w-16 h-16 mx-auto mb-6 text-success" />
            <h3 className="text-3xl font-bold mb-4 text-foreground">
              Access Private Repositories
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Pioneer and Architect members get access to 50+ additional private repositories including proprietary trading algorithms and advanced analytics tools
            </p>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-success to-success/80 hover:from-success/90 hover:to-success/70 font-bold px-10 py-6"
              onClick={() => navigate("/membership")}
            >
              Upgrade for Full Access
            </Button>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CodeRepository;
