import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Book, Search, ChevronRight, Code, Wallet, Shield, Zap, TrendingUp, Users, Settings } from "lucide-react";

const Documentation = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const sections = [
    {
      icon: Book,
      title: "Getting Started",
      description: "Complete onboarding guide for new members",
      articles: [
        "Platform Overview & Navigation",
        "Account Setup & KYC Process",
        "Membership Tier Benefits",
        "First Steps After Approval",
        "Security Best Practices"
      ]
    },
    {
      icon: Wallet,
      title: "Wallet Management",
      description: "Multi-chain wallet integration and custody",
      articles: [
        "Connecting Your Wallet",
        "Multi-Chain Support Guide",
        "Hardware Wallet Integration",
        "Transaction Security",
        "Gas Optimization Strategies"
      ]
    },
    {
      icon: TrendingUp,
      title: "Investment Tools",
      description: "Platform features for deal flow and analysis",
      articles: [
        "Deal Flow Dashboard",
        "Due Diligence Framework",
        "Portfolio Tracking",
        "Performance Analytics",
        "Co-Investment Process"
      ]
    },
    {
      icon: Code,
      title: "Trading & Automation",
      description: "AI trading bots and automated strategies",
      articles: [
        "Creating Trading Bots",
        "Strategy Configuration",
        "Risk Parameters",
        "Backtesting Tools",
        "Performance Monitoring"
      ]
    },
    {
      icon: Zap,
      title: "Token Launchpad",
      description: "Launch and manage token projects",
      articles: [
        "Creating Token Launches",
        "Tokenomics Planning",
        "Liquidity Management",
        "Marketing Tools",
        "Compliance Guidelines"
      ]
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Platform security and regulatory compliance",
      articles: [
        "Two-Factor Authentication",
        "API Key Management",
        "Data Privacy Controls",
        "Regulatory Compliance",
        "Audit Reports"
      ]
    },
    {
      icon: Users,
      title: "Network & Community",
      description: "Connecting with members and resources",
      articles: [
        "Member Directory",
        "Private Forums",
        "Event Calendar",
        "Mentorship Program",
        "Referral System"
      ]
    },
    {
      icon: Settings,
      title: "API & Integrations",
      description: "Developer documentation and API access",
      articles: [
        "API Authentication",
        "REST API Reference",
        "WebSocket Feeds",
        "Third-Party Integrations",
        "Rate Limits & Quotas"
      ]
    }
  ];

  const quickLinks = [
    { title: "Platform Status", url: "#" },
    { title: "API Documentation", url: "#" },
    { title: "Video Tutorials", url: "#" },
    { title: "FAQ", url: "#" },
    { title: "Contact Support", url: "#" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(220_85%_65%/0.08),transparent_50%)]" />
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-12 pt-16">
            <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-primary/10 text-primary border-primary/30">
              <Book className="w-4 h-4 mr-2" />
              DOCUMENTATION
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Platform Guide
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive documentation for all Genesis One features and tools
            </p>
          </div>

          {/* Search */}
          <Card className="p-6 mb-12 bg-card/80 backdrop-blur-xl border-2 border-primary/20 max-w-3xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search documentation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 text-lg bg-background/50 border-primary/30"
              />
            </div>
          </Card>

          {/* Quick Links */}
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            {quickLinks.map((link, i) => (
              <Button key={i} variant="outline" className="border-primary/30 hover:border-secondary/50">
                {link.title}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ))}
          </div>

          {/* Documentation Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {sections.map((section, i) => (
              <Card key={i} className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-accent/40 transition-all group">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 border-2 border-accent/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <section.icon className="w-8 h-8 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors mb-2">
                      {section.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {section.description}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {section.articles.map((article, j) => (
                    <li key={j}>
                      <Button
                        variant="ghost"
                        className="w-full justify-between text-left p-3 hover:bg-accent/10 hover:text-accent"
                      >
                        <span>{article}</span>
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          {/* Additional Resources */}
          <Card className="p-12 bg-gradient-to-br from-primary/10 to-accent/5 border-2 border-primary/30 text-center">
            <h3 className="text-3xl font-bold mb-4 text-foreground">
              Need Additional Help?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Our support team is available 24/7 for Pioneer and Architect members
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 font-bold px-10">
                Contact Support
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-accent/50 hover:border-accent font-semibold px-10">
                Schedule Onboarding Call
              </Button>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Documentation;
