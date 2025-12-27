import { MainLayout } from "@/components/layout/MainLayout";
import { SuperGrokChat } from "@/components/SuperGrokChat";
import { XSentimentWidget } from "@/components/dashboard/XSentimentWidget";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Zap, Globe, Shield, Twitter, Newspaper, Radio } from "lucide-react";
import { XVerifiedBadge } from "@/components/XVerifiedBadge";
import { SEO, webPageSchema } from "@/components/SEO";

const Grok = () => {
  return (
    <MainLayout showParticles>
      <SEO
        title="SuperGrok AI — Real-Time Crypto Intelligence"
        description="Advanced AI assistant powered by xAI Grok with Live Search. Get real-time data from X, web, and news sources for crypto insights."
        keywords="AI assistant, xAI Grok, crypto AI, real-time search, X sentiment, blockchain analysis"
        canonicalUrl="https://genesis-one.io/grok"
        structuredData={webPageSchema(
          "SuperGrok AI",
          "Advanced AI assistant with real-time search capabilities",
          "https://genesis-one.io/grok"
        )}
      />
      
      <main className="pt-16 pb-16" role="main" aria-label="SuperGrok AI assistant">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <header className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/5 backdrop-blur-sm mb-6">
              <Sparkles className="w-4 h-4 text-amber-500" aria-hidden="true" />
              <span className="text-sm font-mono text-amber-500">POWERED BY xAI GROK</span>
              <XVerifiedBadge size="sm" />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                SuperGrok AI
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced AI with Live Search - real-time data from X, web, and news sources
            </p>
          </header>

          {/* Features */}
          <section 
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
            aria-label="SuperGrok features"
          >
            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                    <Twitter className="w-6 h-6 text-blue-500" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold mb-2 text-sm md:text-base">X Live Search</h2>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    Real-time posts and trends
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                    <Globe className="w-6 h-6 text-green-500" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold mb-2 text-sm md:text-base">Web Search</h2>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    Current web data
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-4">
                    <Newspaper className="w-6 h-6 text-orange-500" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold mb-2 text-sm md:text-base">News Sources</h2>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    Breaking news
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Radio className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold mb-2 text-sm md:text-base">Citations</h2>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    Verified sources
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* X Sentiment Dashboard */}
          <section className="mb-12 animate-fade-in" aria-label="X Sentiment Dashboard">
            <XSentimentWidget />
          </section>

          {/* Chat Interface */}
          <div className="animate-scale-in" role="region" aria-label="Chat with SuperGrok">
            <SuperGrokChat />
          </div>

          {/* Capabilities */}
          <Card className="mt-12 border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" aria-hidden="true" />
                Real-Time Capabilities
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="space-y-2" aria-label="SuperGrok capabilities - part 1">
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Live crypto sentiment from X posts
                  </li>
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Breaking news and market updates
                  </li>
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Trending topics and narratives
                  </li>
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Influential account monitoring
                  </li>
                </ul>
                <ul className="space-y-2" aria-label="SuperGrok capabilities - part 2">
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Token price analysis with context
                  </li>
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> DeFi protocol news and updates
                  </li>
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Security alerts and warnings
                  </li>
                  <li className="text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">•</span> Verified source citations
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
