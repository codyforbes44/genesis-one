import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bot, TrendingUp, Zap, Activity } from "lucide-react";
import { BotManager } from "@/components/trade/BotManager";
import { BotCreator } from "@/components/trade/BotCreator";
import { StatsGridSkeleton, CardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";
import { useSession } from "@/hooks/useSession";
import { PageHero } from "@/components/layout/PageHero";

const Trade = () => {
  const { userId, loading, error, retry } = useSession();

  useLoadingAnnounce(loading, "Trading bots loaded");

  if (error) {
    return (
      <MemberLayout title="Trade Bots" description="AI-powered automated trading">
        <div className="max-w-7xl mx-auto">
          <InlineError message={error.message} onRetry={retry} />
        </div>
      </MemberLayout>
    );
  }

  return (
    <MemberLayout title="Trade Bots" description="AI-powered automated trading">
      <main 
        className="max-w-7xl mx-auto space-y-6"
        role="main"
        aria-label="Trading bots management"
      >
        <PageHero
          icon={Bot}
          badgeText="AI Trading Bots"
          title="Automated Trading"
          description="Deploy AI-powered trading bots with advanced strategies and 24/7 execution"
        />

        {/* Stats */}
        {loading ? (
          <StatsGridSkeleton count={4} />
        ) : (
          <section 
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            aria-label="Trading statistics"
          >
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xl font-bold" aria-label="1,847 active bots">1,847</p>
                  <p className="text-xs text-muted-foreground">Active Bots</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-secondary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xl font-bold" aria-label="67.3% average success rate">67.3%</p>
                  <p className="text-xs text-muted-foreground">Avg Success</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-accent" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xl font-bold" aria-label="24/7 monitoring">24/7</p>
                  <p className="text-xs text-muted-foreground">Monitoring</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xl font-bold" aria-label="34.7 thousand trades today">34.7K</p>
                  <p className="text-xs text-muted-foreground">Trades Today</p>
                </div>
              </div>
            </Card>
          </section>
        )}

        {/* Main Content */}
        {loading ? (
          <div className="space-y-4">
            <div className="h-10 bg-muted rounded animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <CardSkeleton className="h-64" />
              <CardSkeleton className="h-64" />
            </div>
          </div>
        ) : userId ? (
          <Tabs defaultValue="bots" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="bots">My Bots</TabsTrigger>
              <TabsTrigger value="create">Create Bot</TabsTrigger>
            </TabsList>
            
            <TabsContent value="bots" role="tabpanel" aria-label="Your trading bots">
              <BotManager userId={userId} />
            </TabsContent>
            
            <TabsContent value="create" role="tabpanel" aria-label="Create new trading bot">
              <BotCreator userId={userId} />
            </TabsContent>
          </Tabs>
        ) : (
          <Card className="p-12 text-center bg-card/50 backdrop-blur-sm border-primary/20">
            <p className="text-muted-foreground">Please sign in to manage trading bots</p>
          </Card>
        )}
      </main>
    </MemberLayout>
  );
};

export default Trade;
