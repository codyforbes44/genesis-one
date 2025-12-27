import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FlaskConical, Download, ExternalLink, Search, Calendar, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSession } from "@/hooks/useSession";
import { AIReportGenerator } from "@/components/research/AIReportGenerator";
import { SEO, webPageSchema } from "@/components/SEO";

const Research = () => {
  const navigate = useNavigate();
  const { user, loading } = useSession({ redirectOnUnauthenticated: "/auth" });
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const researchReports = [
    {
      title: "Q1 2025 Blockchain Infrastructure Investment Landscape",
      date: "January 15, 2025",
      category: "Market Analysis",
      description: "Comprehensive analysis of 247 infrastructure projects with institutional funding. Deep dive into scalability solutions, interoperability protocols, and emerging consensus mechanisms.",
      pages: 89,
      downloads: 1247,
      exclusive: true,
      tier: "Pioneer+"
    },
    {
      title: "Layer 2 Scaling: Comparative Performance Metrics",
      date: "December 28, 2024",
      category: "Technical Analysis",
      description: "Benchmark testing of Optimistic vs Zero-Knowledge rollups. TPS analysis, gas costs, security trade-offs, and institutional adoption trends.",
      pages: 67,
      downloads: 2134,
      exclusive: false,
      tier: "All Members"
    },
    {
      title: "DeFi Protocol Risk Assessment Framework 2025",
      date: "December 15, 2024",
      category: "Risk Management",
      description: "Proprietary scoring system for evaluating smart contract security, liquidity risks, governance vulnerabilities, and regulatory exposure in DeFi protocols.",
      pages: 112,
      downloads: 892,
      exclusive: true,
      tier: "Architect"
    },
    {
      title: "Real-World Asset Tokenization: Legal & Technical Overview",
      date: "November 30, 2024",
      category: "Emerging Trends",
      description: "Analysis of RWA tokenization platforms, regulatory frameworks across jurisdictions, custody solutions, and market opportunity sizing ($16T TAM).",
      pages: 78,
      downloads: 1567,
      exclusive: true,
      tier: "Pioneer+"
    },
    {
      title: "Crypto Fund Performance Analysis 2024",
      date: "November 15, 2024",
      category: "Market Analysis",
      description: "Benchmark study of 150+ crypto hedge funds. Strategy breakdown, correlation analysis, Sharpe ratios, and top quartile positioning metrics.",
      pages: 94,
      downloads: 3421,
      exclusive: false,
      tier: "All Members"
    },
    {
      title: "On-Chain Data Intelligence: Trading Signals & Indicators",
      date: "October 28, 2024",
      category: "Data Science",
      description: "Machine learning models for analyzing wallet clustering, whale movements, exchange flows, and predictive indicators with 73% accuracy.",
      pages: 145,
      downloads: 678,
      exclusive: true,
      tier: "Architect"
    }
  ];

  const categories = ["All", "Market Analysis", "Technical Analysis", "Risk Management", "Emerging Trends", "Data Science"];

  const filteredReports = researchReports.filter(report => {
    const matchesSearch = searchQuery === "" || 
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = activeCategory === "All" || report.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  if (loading || !user) return null;

  return (
    <MainLayout>
      <SEO
        title="Research Center — AI-Powered Investment Intelligence"
        description="Institutional-grade research reports and AI-powered market intelligence for blockchain investments. Generate custom reports with xAI Grok."
        keywords="crypto research, blockchain analysis, investment reports, AI research, market intelligence"
        canonicalUrl="https://genesis-one.io/research"
        structuredData={webPageSchema(
          "Research Center",
          "AI-powered investment research and market intelligence",
          "https://genesis-one.io/research"
        )}
      />
      
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--accent)/0.08),transparent_50%)]" />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-8 md:mb-12 pt-12 md:pt-16">
            <Badge className="mb-4 md:mb-6 px-4 md:px-6 py-2 text-xs md:text-sm font-semibold bg-accent/10 text-accent border-accent/30">
              <FlaskConical className="w-4 h-4 mr-2" />
              RESEARCH CENTER
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
              Investment Research
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
              Institutional-grade analysis and AI-powered market intelligence for blockchain investments
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-8 md:mb-12">
            {[
              { label: "Research Reports", value: "247" },
              { label: "Total Downloads", value: "94K+" },
              { label: "Analyst Team", value: "23" },
              { label: "Data Sources", value: "150+" }
            ].map((stat, i) => (
              <Card key={i} className="p-4 md:p-6 bg-card/80 backdrop-blur-xl border-2 border-primary/20 text-center">
                <div className="text-2xl md:text-3xl font-bold text-secondary mb-1 md:mb-2">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </Card>
            ))}
          </div>

          {/* Tabs */}
          <Tabs defaultValue="generate" className="space-y-6 md:space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 bg-card/50 border border-primary/20">
              <TabsTrigger value="generate" className="gap-2 text-xs md:text-sm">
                <Sparkles className="w-4 h-4" />
                <span className="hidden sm:inline">AI Generator</span>
                <span className="sm:hidden">AI</span>
              </TabsTrigger>
              <TabsTrigger value="library" className="gap-2 text-xs md:text-sm">
                <FlaskConical className="w-4 h-4" />
                <span className="hidden sm:inline">Report Library</span>
                <span className="sm:hidden">Library</span>
              </TabsTrigger>
            </TabsList>

            {/* AI Generator Tab */}
            <TabsContent value="generate">
              <AIReportGenerator />
            </TabsContent>

            {/* Library Tab */}
            <TabsContent value="library" className="space-y-6 md:space-y-8">
              {/* Search & Filter */}
              <Card className="p-4 md:p-6 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
                <div className="flex flex-col gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      placeholder="Search research reports..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-background/50 border-primary/30"
                    />
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {categories.map(cat => (
                      <Button
                        key={cat}
                        variant={activeCategory === cat ? "default" : "outline"}
                        size="sm"
                        onClick={() => setActiveCategory(cat)}
                        className={`text-xs ${activeCategory === cat ? "bg-accent hover:bg-accent/90" : ""}`}
                      >
                        {cat}
                      </Button>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Research Reports */}
              <div className="space-y-4 md:space-y-6">
                {filteredReports.map((report, i) => (
                  <Card key={i} className="p-4 md:p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-accent/40 transition-all group">
                    <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
                      <div className="flex-1 space-y-3 md:space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 md:gap-3 flex-wrap">
                              <Badge variant="outline" className="font-semibold text-xs">
                                {report.category}
                              </Badge>
                              {report.exclusive && (
                                <Badge className="bg-secondary/10 text-secondary border-secondary/30 text-xs">
                                  {report.tier}
                                </Badge>
                              )}
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                                {report.date}
                              </div>
                            </div>
                            <h3 className="text-lg md:text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
                              {report.title}
                            </h3>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {report.description}
                        </p>

                        <div className="flex items-center gap-4 md:gap-6 text-xs md:text-sm text-muted-foreground">
                          <span>{report.pages} pages</span>
                          <span className="flex items-center gap-1">
                            <Download className="w-3 h-3 md:w-4 md:h-4" />
                            {report.downloads.toLocaleString()} downloads
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-row lg:flex-col gap-2 md:gap-3 lg:w-48">
                        <Button className="flex-1 lg:w-full bg-accent hover:bg-accent/90 text-xs md:text-sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                        <Button variant="outline" className="flex-1 lg:w-full border-primary/30 text-xs md:text-sm">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {filteredReports.length === 0 && (
                <Card className="p-8 md:p-12 bg-card/80 backdrop-blur-xl border-2 border-primary/20 text-center">
                  <p className="text-muted-foreground">No research reports found matching your criteria</p>
                </Card>
              )}
            </TabsContent>
          </Tabs>

          {/* CTA */}
          <Card className="mt-8 md:mt-12 p-8 md:p-12 bg-gradient-to-br from-accent/10 to-primary/5 border-2 border-accent/30 text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4 text-foreground">
              Get Access to Exclusive Research
            </h3>
            <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto">
              Upgrade to Pioneer or Architect tier for access to proprietary analysis, data models, and early-stage deal intelligence
            </p>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 font-bold px-8 md:px-10 py-5 md:py-6"
              onClick={() => navigate("/membership")}
            >
              Upgrade Membership
            </Button>
          </Card>
        </div>
      </main>
    </MainLayout>
  );
};

export default Research;
