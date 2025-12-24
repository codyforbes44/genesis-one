import { useState, useEffect, useCallback } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { ArrowRightLeft, TrendingUp, DollarSign } from "lucide-react";
import { SwapInterface } from "@/components/swap/SwapInterface";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { StatsGridSkeleton, CardSkeleton, PageHeaderSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";

const Swap = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadSession = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (!session) {
        navigate("/auth");
        return;
      }
      setUserId(session.user.id);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to load session"));
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUserId(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate, loadSession]);

  useLoadingAnnounce(loading, "Swap interface loaded");

  if (error) {
    return (
      <MainLayout>
        <div className="py-8 container mx-auto px-4 max-w-7xl">
          <InlineError message={error.message} onRetry={loadSession} />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <main className="py-8" role="main" aria-label="Token swap interface">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Hero */}
          <header className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <ArrowRightLeft className="w-5 h-5 text-primary" aria-hidden="true" />
              <span className="text-sm font-medium text-primary">Token Swaps</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Best Rates Guaranteed
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Swap tokens across multiple chains with aggregated liquidity and minimal slippage
            </p>
          </header>

          {/* Stats */}
          {loading ? (
            <div className="mb-12">
              <StatsGridSkeleton count={3} />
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
