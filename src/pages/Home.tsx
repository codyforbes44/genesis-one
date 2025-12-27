import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { 
  Cpu, Code, Shield, Zap, ExternalLink, FileCode, 
  Server, GitBranch, Scale, Activity, ArrowRight, CheckCircle2 
} from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  const ecosystemProjects = [
    {
      name: "Kernel.cool",
      tagline: "AI-Powered dApp Development",
      description: "Rapid prototyping and deployment of decentralized applications on Genesis One using AI assistance.",
      icon: Cpu,
      status: "Coming Q2 2026",
      url: "#"
    },
    {
      name: "SolStack.me",
      tagline: "Cross-Chain DeFi Bridge",
      description: "Seamless asset transfers between Solana, Ethereum, and Genesis One with minimal fees.",
      icon: GitBranch,
      status: "Coming Q3 2026",
      url: "#"
    },
    {
      name: "Restitution.dev",
      tagline: "Fraud Recovery Infrastructure",
      description: "On-chain registry for tracking scam wallets and enabling victim compensation claims.",
      icon: Scale,
      status: "Live on Testnet",
      url: "#"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "No Pre-mine",
      description: "Every GEN1 token is mined fairly from block 0. No insider allocation."
    },
    {
      icon: Code,
      title: "No Admin Keys",
      description: "Immutable post-launch. No backdoors, no emergency stops, no overrides."
    },
    {
      icon: Activity,
      title: "No Lies",
      description: "100% open-source. Every claim is verifiable on-chain."
    }
  ];

  const quickStats = [
    { label: "Block Time", value: "~10 sec" },
    { label: "Consensus", value: "SHA-256 PoW" },
    { label: "Total Supply", value: "21M GEN1" },
    { label: "Launch", value: "May 2026" }
  ];

  return (
    <MainLayout showParticles>
      <div className="pt-16 pb-20">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-20 animate-fade-in">
            <Badge className="mb-6 px-6 py-2 bg-primary/10 text-primary border-primary/30">
              <Zap className="w-4 h-4 mr-2" />
              THE FIRST HONEST CHAIN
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
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Genesis One is a Proof-of-Work blockchain built to prove that crypto can be honest. 
              100% mined. 100% open-source. Zero insider advantage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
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
                onClick={() => navigate("/blockchain")}
              >
                <Server className="w-5 h-5 mr-2" />
                Explore Chain
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-6">
              {quickStats.map((stat, i) => (
                <div key={i} className="px-6 py-3 rounded-lg bg-card/50 border border-primary/20">
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                  <div className="text-lg font-bold text-foreground">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Principles */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
              Founding Principles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, i) => (
                <Card key={i} className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-accent/40 transition-all group text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 border-2 border-primary/30 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          {/* Ecosystem Projects */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-secondary/10 text-secondary border-secondary/30">
                ECOSYSTEM
              </Badge>
              <h2 className="text-3xl font-bold text-foreground">
                Building the Future
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ecosystemProjects.map((project, i) => (
                <Card key={i} className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-secondary/40 transition-all group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-secondary/10 border-2 border-secondary/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <project.icon className="w-7 h-7 text-secondary" />
                    </div>
                    <Badge className={`text-xs ${
                      project.status.includes("Live") 
                        ? "bg-primary/10 text-primary border-primary/30" 
                        : "bg-muted/10 text-muted-foreground border-muted/30"
                    }`}>
                      {project.status}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-secondary transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-secondary mb-3">{project.tagline}</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    {project.description}
                  </p>
                  <Button variant="ghost" className="p-0 h-auto text-muted-foreground hover:text-secondary">
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Card>
              ))}
            </div>
          </div>

          {/* Why Genesis One */}
          <Card className="mb-20 p-12 bg-gradient-to-br from-primary/10 to-accent/5 border-2 border-primary/30">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
                Why Genesis One?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  "Fair launch with 100% mined distribution",
                  "SHA-256 Proof-of-Work—proven since Bitcoin",
                  "Built on Substrate with Rust safety",
                  "Native fraud recovery via Restitution.dev",
                  "Cross-chain bridges to Solana & Ethereum",
                  "Community governance post-launch"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* CTA Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4 text-foreground">
              Join the Movement
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Genesis One launches May 2026. Run a node, contribute code, or simply spread the word.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 font-bold px-10">
                <Server className="w-5 h-5 mr-2" />
                Run a Node
              </Button>
              <Button size="lg" variant="outline" className="border-accent/50 text-accent hover:bg-accent/10">
                <Code className="w-5 h-5 mr-2" />
                Contribute on GitHub
              </Button>
              <Button size="lg" variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
                <ExternalLink className="w-5 h-5 mr-2" />
                Join Discord
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Home;
