import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Book, Search, ChevronRight, Code, Server, Shield, Zap, GitBranch, Database, Terminal, FileCode, ExternalLink, Cpu } from "lucide-react";

const Documentation = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const sections = [
    {
      icon: Server,
      title: "Running a Node",
      description: "Set up and operate a Genesis One full node",
      articles: [
        "System Requirements & Prerequisites",
        "Quick Start Guide",
        "Node Configuration Options",
        "Connecting to Testnet",
        "Syncing & Troubleshooting"
      ]
    },
    {
      icon: Cpu,
      title: "Mining Setup",
      description: "Start mining GEN1 with SHA-256 hardware",
      articles: [
        "Mining Hardware Requirements",
        "Solo Mining Configuration",
        "Pool Mining Guide",
        "Optimizing Hashrate",
        "Mining Economics & Halving"
      ]
    },
    {
      icon: Code,
      title: "Developer Tools",
      description: "Build on Genesis One with Substrate pallets",
      articles: [
        "Development Environment Setup",
        "Substrate Pallet Development",
        "Smart Contract Patterns",
        "Testing & Debugging",
        "Deployment Guide"
      ]
    },
    {
      icon: Terminal,
      title: "RPC API Reference",
      description: "Interact with the chain programmatically",
      articles: [
        "API Authentication",
        "JSON-RPC Methods",
        "WebSocket Subscriptions",
        "Query Chain State",
        "Submit Transactions"
      ]
    },
    {
      icon: GitBranch,
      title: "Cross-Chain Bridges",
      description: "Bridge assets between chains",
      articles: [
        "Bridge Architecture Overview",
        "Solana Bridge Integration",
        "Ethereum Bridge Integration",
        "Asset Wrapping & Unwrapping",
        "Security Considerations"
      ]
    },
    {
      icon: Database,
      title: "Restitution System",
      description: "Fraud recovery and victim claims",
      articles: [
        "Restitution Registry Overview",
        "Submitting Claims",
        "Verification Process",
        "Clawback Mechanisms",
        "Arbitration Procedures"
      ]
    },
    {
      icon: Shield,
      title: "Security Guidelines",
      description: "Best practices for secure development",
      articles: [
        "Security Audit Checklist",
        "Common Vulnerability Patterns",
        "Safe Transaction Handling",
        "Key Management",
        "Bug Bounty Program"
      ]
    },
    {
      icon: FileCode,
      title: "Protocol Specifications",
      description: "Technical documentation of GEN1 internals",
      articles: [
        "Consensus Mechanism",
        "Block Structure",
        "Transaction Lifecycle",
        "State Transition Function",
        "Network Protocol"
      ]
    }
  ];

  const quickLinks = [
    { title: "Whitepaper", url: "/whitepaper" },
    { title: "GitHub Repository", url: "https://github.com" },
    { title: "Testnet Faucet", url: "#" },
    { title: "Block Explorer", url: "#" },
    { title: "Discord Community", url: "#" }
  ];

  return (
    <MainLayout>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(var(--accent)/0.08),transparent_50%)]" />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-12 pt-16">
            <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-primary/10 text-primary border-primary/30">
              <Book className="w-4 h-4 mr-2" />
              DEVELOPER DOCS
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Documentation
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to build on Genesis One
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
              <Button 
                key={i} 
                variant="outline" 
                className="border-primary/30 hover:border-accent/50"
                onClick={() => {
                  if (link.url.startsWith('http')) {
                    window.open(link.url, '_blank');
                  } else {
                    window.location.href = link.url;
                  }
                }}
              >
                {link.title}
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            ))}
          </div>

          {/* Getting Started Banner */}
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-accent/5 border-2 border-primary/30">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Zap className="w-10 h-10 text-primary" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-foreground mb-2">New to Genesis One?</h2>
                <p className="text-muted-foreground mb-4">
                  Start with our 5-minute quickstart guide to run your first node and interact with the network.
                </p>
                <Button className="bg-primary hover:bg-primary/90">
                  Start Building
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </Card>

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
          <Card className="p-12 bg-card/80 backdrop-blur-xl border-2 border-primary/30 text-center">
            <h3 className="text-3xl font-bold mb-4 text-foreground">
              Need Help?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our developer community on Discord or open an issue on GitHub
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 font-bold px-10">
                Join Discord
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-accent/50 hover:border-accent font-semibold px-10">
                GitHub Issues
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </MainLayout>
  );
};

export default Documentation;
