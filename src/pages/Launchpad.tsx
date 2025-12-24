import { useState, useEffect, useCallback } from "react";
import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Rocket, TrendingUp, Users, Zap } from "lucide-react";
import { LaunchpadForm } from "@/components/launchpad/LaunchpadForm";
import { LaunchList } from "@/components/launchpad/LaunchList";
import { supabase } from "@/integrations/supabase/client";
import { StatsGridSkeleton, CardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";

const Launchpad = () => {
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadUser = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (session?.user) {
        setUserId(session.user.id);
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to load session"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  useLoadingAnnounce(loading, "Launchpad loaded");

  if (error) {
    return (
      <MemberLayout title="Launchpad" description="Deploy tokens across chains">
        <div className="max-w-7xl mx-auto">
          <InlineError message={error.message} onRetry={loadUser} />
        </div>
      </MemberLayout>
    );
  }

  return (
    <MemberLayout title="Launchpad" description="Deploy tokens across chains">
      <main 
        className="max-w-7xl mx-auto space-y-6"
        role="main"
        aria-label="Token launchpad"
      >
        {/* Hero */}
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Rocket className="w-5 h-5 text-primary" aria-hidden="true" />
            <span className="text-sm font-medium text-primary">Token Launchpad</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Launch Your Token
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Deploy tokens with instant liquidity, fair launch, and advanced security
          </p>
        </header>

        {/* Stats */}
        {loading ? (
          <StatsGridSkeleton count={3} />
        ) : (
          <section 
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
            aria-label="Launchpad statistics"
          >
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xl font-bold" aria-label="1,247 tokens launched">1,247</p>
                  <p className="text-xs text-muted-foreground">Tokens Launched</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-secondary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xl font-bold" aria-label="45.2 thousand active traders">45.2K</p>
                  <p className="text-xs text-muted-foreground">Active Traders</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-accent" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xl font-bold" aria-label="$127 million total liquidity">$127M</p>
                  <p className="text-xs text-muted-foreground">Total Liquidity</p>
                </div>
              </div>
            </Card>
          </section>
        )}

        {/* Main Content */}
        {loading ? (
          <div className="space-y-4">
            <div className="h-10 bg-muted rounded animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <CardSkeleton className="h-64" />
              <CardSkeleton className="h-64" />
              <CardSkeleton className="h-64" />
            </div>
          </div>
        ) : userId ? (
          <Tabs defaultValue="explore" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="explore">Explore Launches</TabsTrigger>
              <TabsTrigger value="create">Create Launch</TabsTrigger>
            </TabsList>
            
            <TabsContent value="explore" role="tabpanel" aria-label="Explore token launches">
              <LaunchList />
            </TabsContent>
            
            <TabsContent value="create" role="tabpanel" aria-label="Create a new token launch">
              <LaunchpadForm userId={userId} />
            </TabsContent>
          </Tabs>
        ) : (
          <Card className="p-12 text-center bg-card/50 backdrop-blur-sm border-primary/20">
            <p className="text-muted-foreground">Please sign in to access the launchpad</p>
          </Card>
        )}
      </main>
    </MemberLayout>
  );
};

export default Launchpad;
