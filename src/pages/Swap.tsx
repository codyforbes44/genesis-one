import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { ArrowRightLeft, TrendingUp, DollarSign } from "lucide-react";
import { SwapInterface } from "@/components/swap/SwapInterface";
import { StatsGridSkeleton, CardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";
import { useSession } from "@/hooks/useSession";
import { PageHero } from "@/components/layout/PageHero";

const Swap = () => {
  const { userId, loading, error, retry } = useSession({ 
    redirectOnUnauthenticated: "/auth" 
  });

  useLoadingAnnounce(loading, "Swap interface loaded");

  if (error) {
    return (
      <MainLayout>
        <div className="py-8 container mx-auto px-4 max-w-7xl">
          <InlineError message={error.message} onRetry={retry} />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <main className="py-8" role="main" aria-label="Token swap interface">
        <div className="container mx-auto px-4 max-w-7xl">
          <PageHero
            icon={ArrowRightLeft}
            badgeText="Token Swaps"
            title="Best Rates Guaranteed"
            description="Swap tokens across multiple chains with aggregated liquidity and minimal slippage"
            size="large"
          />

          {/* Stats */}
          {loading ? (
            <div className="mb-12">
              <StatsGridSkeleton count={3} columns={3} />
            </div>
          ) : (
            <section 
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
              aria-label="Swap statistics"
            >
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold" aria-label="$2.4 billion 24 hour volume">$2.4B</p>
                    <p className="text-sm text-muted-foreground">24h Volume</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <ArrowRightLeft className="w-6 h-6 text-secondary" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold" aria-label="847 thousand swaps today">847K</p>
                    <p className="text-sm text-muted-foreground">Swaps Today</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold" aria-label="0.3% average fee">0.3%</p>
                    <p className="text-sm text-muted-foreground">Avg Fee</p>
                  </div>
                </div>
              </Card>
            </section>
          )}

          {/* Swap Interface */}
          <div className="max-w-2xl mx-auto">
            {loading ? (
              <CardSkeleton className="h-96" />
            ) : userId ? (
              <SwapInterface userId={userId} />
            ) : null}
          </div>
        </div>
      </main>
    </MainLayout>
  );
};

export default Swap;
