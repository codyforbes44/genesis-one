import { useState, useEffect, useCallback } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { Search, TrendingUp, BarChart3, Zap } from "lucide-react";
import { TokenAnalyzer } from "@/components/analyze/TokenAnalyzer";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { StatsGridSkeleton, CardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";

const Analyze = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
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
      setUser(session.user);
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
        setUser(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate, loadSession]);

  useLoadingAnnounce(loading, "Token analyzer loaded");

  if (error) {
    return (
      <MainLayout className="cyber-grid">
        <div className="container mx-auto px-4 py-8">
          <InlineError message={error.message} onRetry={loadSession} />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout className="cyber-grid">
      <main className="container mx-auto px-4 py-8" role="main" aria-label="Token analysis tools">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <header className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <BarChart3 className="w-5 h-5 text-primary" aria-hidden="true" />
              <span className="text-sm font-medium text-primary">Token Analysis</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Deep Token Insights
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              AI-powered analysis of tokenomics, holder distribution, liquidity metrics, and smart contract security
            </p>
          </header>

          {/* Features */}
          {loading ? (
            <div className="mb-12">
              <StatsGridSkeleton count={3} />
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
