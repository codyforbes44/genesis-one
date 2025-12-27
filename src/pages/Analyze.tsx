import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { Search, TrendingUp, BarChart3, Zap } from "lucide-react";
import { TokenAnalyzer } from "@/components/analyze/TokenAnalyzer";
import { StatsGridSkeleton, CardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";
import { useSession } from "@/hooks/useSession";
import { PageHero } from "@/components/layout/PageHero";

const Analyze = () => {
  const { user, loading, error, retry } = useSession({ 
    redirectOnUnauthenticated: "/auth" 
  });

  useLoadingAnnounce(loading, "Token analyzer loaded");

  if (error) {
    return (
      <MainLayout className="cyber-grid">
        <div className="container mx-auto px-4 py-8">
          <InlineError message={error.message} onRetry={retry} />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout className="cyber-grid">
      <main className="container mx-auto px-4 py-8" role="main" aria-label="Token analysis tools">
        <div className="max-w-7xl mx-auto">
          <PageHero
            icon={BarChart3}
            badgeText="Token Analysis"
            title="Deep Token Insights"
            description="AI-powered analysis of tokenomics, holder distribution, liquidity metrics, and smart contract security"
            size="large"
          />

          {/* Features */}
          {loading ? (
            <div className="mb-12">
              <StatsGridSkeleton count={3} columns={3} />
            </div>
          ) : (
            <section 
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
              aria-label="Analysis features"
            >
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Search className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold text-lg">Smart Search</h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  Search by address, symbol, or name across multiple chains
                </p>
              </Card>
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-secondary" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold text-lg">Real-Time Data</h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  Live price feeds, volume tracking, and holder analytics
                </p>
              </Card>
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-accent" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold text-lg">AI Insights</h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  Automated risk scoring and opportunity detection
                </p>
              </Card>
            </section>
          )}

          {/* Token Analyzer */}
          {loading ? (
            <div className="space-y-6">
              <CardSkeleton className="h-24" />
              <CardSkeleton className="h-64" />
            </div>
          ) : user ? (
            <TokenAnalyzer />
          ) : null}
        </div>
      </main>
    </MainLayout>
  );
};

export default Analyze;
