import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Rocket, TrendingUp, Users, Zap } from "lucide-react";
import { LaunchpadForm } from "@/components/launchpad/LaunchpadForm";
import { LaunchList } from "@/components/launchpad/LaunchList";
import { StatsGridSkeleton, CardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";
import { useSession } from "@/hooks/useSession";
import { PageHero } from "@/components/layout/PageHero";

const Launchpad = () => {
  const { userId, loading, error, retry } = useSession();

  useLoadingAnnounce(loading, "Launchpad loaded");

  if (error) {
    return (
      <MemberLayout title="Launchpad" description="Deploy tokens across chains">
        <div className="max-w-7xl mx-auto">
          <InlineError message={error.message} onRetry={retry} />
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
        <PageHero
          icon={Rocket}
          badgeText="Token Launchpad"
          title="Launch Your Token"
          description="Deploy tokens with instant liquidity, fair launch, and advanced security"
        />

        {/* Stats */}
        {loading ? (
          <StatsGridSkeleton count={3} columns={3} />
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
