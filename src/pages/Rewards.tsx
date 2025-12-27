import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Gift, Users, Trophy, Star } from "lucide-react";
import { RewardsCenter } from "@/components/rewards/RewardsCenter";
import { ReferralTracker } from "@/components/rewards/ReferralTracker";
import { StatsGridSkeleton, CardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";
import { useSession } from "@/hooks/useSession";
import { PageHero } from "@/components/layout/PageHero";

const Rewards = () => {
  const { userId, loading, error, retry } = useSession();

  useLoadingAnnounce(loading, "Rewards center loaded");

  if (error) {
    return (
      <MemberLayout title="Rewards" description="Earn while you trade">
        <div className="max-w-7xl mx-auto">
          <InlineError message={error.message} onRetry={retry} />
        </div>
      </MemberLayout>
    );
  }

  return (
    <MemberLayout title="Rewards" description="Earn while you trade">
      <main 
        className="max-w-7xl mx-auto space-y-6"
        role="main"
        aria-label="Rewards and referrals"
      >
        <PageHero
          icon={Trophy}
          badgeText="Rewards & Referrals"
          title="Earn While You Trade"
          description="Get rewarded for platform activity and invite friends to earn passive income"
        />

        {/* Benefits */}
        {loading ? (
          <StatsGridSkeleton count={4} />
        ) : (
          <section 
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            aria-label="Reward benefits"
          >
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Gift className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold text-sm">Trading Rewards</h2>
                  <p className="text-xs text-muted-foreground">Earn on every swap</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-secondary" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold text-sm">Referral Bonus</h2>
                  <p className="text-xs text-muted-foreground">10% of fees</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Star className="w-5 h-5 text-accent" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold text-sm">Level Up</h2>
                  <p className="text-xs text-muted-foreground">Unlock features</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold text-sm">Leaderboards</h2>
                  <p className="text-xs text-muted-foreground">Compete & win</p>
                </div>
              </div>
            </Card>
          </section>
        )}

        {/* Main Content */}
        {loading ? (
          <div className="space-y-4">
            <div className="h-10 bg-muted rounded animate-pulse" />
            <CardSkeleton className="h-64" />
          </div>
        ) : userId ? (
          <Tabs defaultValue="rewards" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="rewards">My Rewards</TabsTrigger>
              <TabsTrigger value="referrals">Referrals</TabsTrigger>
            </TabsList>
            
            <TabsContent value="rewards" role="tabpanel" aria-label="Your rewards">
              <RewardsCenter userId={userId} />
            </TabsContent>
            
            <TabsContent value="referrals" role="tabpanel" aria-label="Your referrals">
              <ReferralTracker userId={userId} />
            </TabsContent>
          </Tabs>
        ) : (
          <Card className="p-12 text-center bg-card/50 backdrop-blur-sm border-primary/20">
            <p className="text-muted-foreground">Please sign in to view your rewards</p>
          </Card>
        )}
      </main>
    </MemberLayout>
  );
};

export default Rewards;
