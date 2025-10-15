import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { SuperGrokChat } from "@/components/SuperGrokChat";
import { ParticleField } from "@/components/ParticleField";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Zap, Globe, Shield } from "lucide-react";

const Grok = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ParticleField />
      <Header />
      
      <div className="pt-32 pb-16">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-mono text-primary">AI-POWERED INSIGHTS</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                SuperGrok AI
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced AI assistant integrated with X (Twitter) for real-time crypto intelligence
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Real-Time Data</h3>
                  <p className="text-sm text-muted-foreground">
                    Connected to live crypto markets and social sentiment
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                    <Globe className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-semibold mb-2">X Integration</h3>
                  <p className="text-sm text-muted-foreground">
                    Powered by Genesis Premium+ verified organization
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-2">Blockchain Expertise</h3>
                  <p className="text-sm text-muted-foreground">
                    Deep knowledge of crypto, DeFi, and decentralization
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chat Interface */}
          <div className="animate-scale-in">
            <SuperGrokChat />
          </div>

          {/* Capabilities */}
          <Card className="mt-12 border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                What SuperGrok Can Do
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    <span className="text-primary">•</span> Explain blockchain concepts and cryptography
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-primary">•</span> Analyze market trends and token metrics
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-primary">•</span> Discuss the founder's vision and Bitcoin philosophy
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-primary">•</span> Provide DeFi protocol insights
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    <span className="text-primary">•</span> Smart contract security best practices
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-primary">•</span> Layer 2 scaling solutions analysis
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-primary">•</span> NFT and Web3 ecosystem guidance
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-primary">•</span> Privacy and decentralization strategies
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Grok;
