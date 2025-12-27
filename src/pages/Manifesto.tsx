import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Eye, Users, Code, FileCode, ExternalLink, CheckCircle2, AlertTriangle, Scale, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Manifesto = () => {
  const navigate = useNavigate();

  const principles = [
    {
      icon: Shield,
      title: "No Pre-mine",
      description: "Every GEN1 token is mined fairly from genesis block. No insider allocation, no team tokens, no VC rounds. The chain launches with zero coins in existence—everyone starts equal.",
      details: [
        "100% mined distribution",
        "Zero founder allocation",
        "No ICO, IDO, or presale",
        "Fair launch from block 0"
      ]
    },
    {
      icon: Code,
      title: "No Admin Keys",
      description: "Once deployed, the chain operates autonomously. No backdoors, no upgrade proxies, no emergency stops. The code is the final authority—immutable and incorruptible.",
      details: [
        "Immutable post-launch",
        "No sudo privileges",
        "No governance override",
        "Code-enforced rules only"
      ]
    },
    {
      icon: Eye,
      title: "No Lies",
      description: "Complete transparency from day one. Every line of code is open-source. Every decision is documented. Every claim is verifiable on-chain. We prove; we don't promise.",
      details: [
        "Full open-source codebase",
        "Public development roadmap",
        "Verifiable on-chain claims",
        "No marketing hype"
      ]
    },
    {
      icon: Scale,
      title: "Restitution-Native",
      description: "Built with fraud recovery at its core. The Restitution.dev registry tracks scam wallets and enables victims to stake claims. Justice isn't an afterthought—it's architecture.",
      details: [
        "On-chain victim registry",
        "Clawback mechanisms",
        "Scam wallet tracking",
        "Decentralized arbitration"
      ]
    }
  ];

  const manifesto = {
    vision: "To become the antidote to crypto fraud—a blockchain that proves its honesty through code, not claims. We exist to demonstrate that decentralized systems can be built without deception.",
    mission: "We are building infrastructure that makes lying unprofitable and honesty verifiable. Genesis One is not just a blockchain; it's a statement that the industry can do better.",
    values: [
      {
        title: "Radical Transparency",
        description: "If it can't be verified, it shouldn't be trusted. Every action, allocation, and decision is on-chain."
      },
      {
        title: "Fair Distribution",
        description: "No insider advantages. The only way to acquire GEN1 is to mine it or earn it through contribution."
      },
      {
        title: "Community Governance",
        description: "After launch, the network belongs to its participants. On-chain voting decides the future."
      },
      {
        title: "Technical Excellence",
        description: "Built on Substrate with SHA-256 PoW. Security through proven cryptography, not promises."
      }
    ]
  };

  const ecosystem = [
    {
      name: "Kernel.cool",
      description: "AI-powered dApp development platform for rapid prototyping on Genesis One",
      url: "#"
    },
    {
      name: "SolStack.me",
      description: "Cross-chain bridge enabling seamless asset transfers between Solana and GEN1",
      url: "#"
    },
    {
      name: "Restitution.dev",
      description: "Fraud recovery registry and victim compensation infrastructure",
      url: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.08),transparent_50%)]" />
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-20 pt-16">
            <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-destructive/10 text-destructive border-destructive/30">
              <AlertTriangle className="w-4 h-4 mr-2" />
              ANTI-SCAM MANIFESTO
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
              No Pre-mine.
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                No Admin Keys.
              </span>
              <br />
              No Lies.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              We don't sell dreams. We build blocks.
            </p>
          </div>

          {/* Vision & Mission */}
          <Card className="p-12 mb-12 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-primary mb-4">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {manifesto.vision}
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-accent mb-4">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {manifesto.mission}
                </p>
              </div>
            </div>
          </Card>

          {/* The Problem */}
          <Card className="p-8 mb-12 bg-destructive/5 border-2 border-destructive/20">
            <h2 className="text-2xl font-bold text-destructive mb-4">The Problem We're Solving</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              The crypto industry has a trust problem. Pre-mines give insiders unfair advantages. 
              Admin keys enable rug pulls. Marketing promises outpace technical reality. 
              Victims have no recourse when projects fail or founders disappear.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-background/50 border border-destructive/20 text-center">
                <div className="text-2xl font-bold text-destructive mb-1">$14B+</div>
                <div className="text-sm text-muted-foreground">Lost to crypto scams in 2023</div>
              </div>
              <div className="p-4 rounded-lg bg-background/50 border border-destructive/20 text-center">
                <div className="text-2xl font-bold text-destructive mb-1">~95%</div>
                <div className="text-sm text-muted-foreground">Tokens have insider pre-allocation</div>
              </div>
              <div className="p-4 rounded-lg bg-background/50 border border-destructive/20 text-center">
                <div className="text-2xl font-bold text-destructive mb-1">Near Zero</div>
                <div className="text-sm text-muted-foreground">Victim recovery rate</div>
              </div>
            </div>
          </Card>

          {/* Core Principles */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
              Founding Principles
            </h2>
            <div className="space-y-8">
              {principles.map((principle, i) => (
                <Card key={i} className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-accent/40 transition-all group">
                  <div className="flex gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 border-2 border-primary/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <principle.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex-1 space-y-4">
                      <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {principle.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {principle.description}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {principle.details.map((detail, j) => (
                          <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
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

          {/* Ecosystem */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
              Ecosystem Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ecosystem.map((project, i) => (
                <Card key={i} className="p-6 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-secondary/40 transition-all group">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-secondary transition-colors">
                      {project.name}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-secondary" />
                  </div>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <Card className="p-12 bg-gradient-to-br from-primary/10 to-accent/5 border-2 border-primary/30 text-center">
            <Heart className="w-12 h-12 mx-auto mb-6 text-primary" />
            <h3 className="text-3xl font-bold mb-4 text-foreground">
              Join the Movement
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Genesis One launches May 2026. Contribute code, run a node, or simply spread the word. 
              No investment required—just conviction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-6"
                onClick={() => navigate("/whitepaper")}
              >
                <FileCode className="w-5 h-5 mr-2" />
                Read Whitepaper
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-accent/50 text-accent hover:bg-accent/10 font-semibold px-10 py-6"
                onClick={() => window.open("https://github.com", "_blank")}
              >
                <Code className="w-5 h-5 mr-2" />
                View on GitHub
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
