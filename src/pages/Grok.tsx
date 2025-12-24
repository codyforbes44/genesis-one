import { MainLayout } from "@/components/layout/MainLayout";
import { SuperGrokChat } from "@/components/SuperGrokChat";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Zap, Globe, Shield } from "lucide-react";

const Grok = () => {
  return (
    <MainLayout showParticles>
      <main className="pt-16 pb-16" role="main" aria-label="SuperGrok AI assistant">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <header className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm mb-6">
              <Sparkles className="w-4 h-4 text-primary" aria-hidden="true" />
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
          </header>

          {/* Features */}
          <section 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            aria-label="SuperGrok features"
          >
            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold mb-2">Real-Time Data</h2>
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
                    <Globe className="w-6 h-6 text-secondary" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold mb-2">X Integration</h2>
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
                    <Shield className="w-6 h-6 text-accent" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold mb-2">Blockchain Expertise</h2>
                  <p className="text-sm text-muted-foreground">
                    Deep knowledge of crypto, DeFi, and decentralization
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Chat Interface */}
          <div className="animate-scale-in" role="region" aria-label="Chat with SuperGrok">
            <SuperGrokChat />
          </div>

          {/* Capabilities */}
          <Card className="mt-12 border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" aria-hidden="true" />
                What SuperGrok Can Do
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="space-y-2" aria-label="SuperGrok capabilities - part 1">
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Explain blockchain concepts and cryptography
                  </li>
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Analyze market trends and token metrics
                  </li>
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Discuss the founder's vision and Bitcoin philosophy
                  </li>
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Provide DeFi protocol insights
                  </li>
                </ul>
                <ul className="space-y-2" aria-label="SuperGrok capabilities - part 2">
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Smart contract security best practices
                  </li>
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Layer 2 scaling solutions analysis
                  </li>
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> NFT and Web3 ecosystem guidance
                  </li>
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Privacy and decentralization strategies
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </MainLayout>
  );
};

export default Grok;
