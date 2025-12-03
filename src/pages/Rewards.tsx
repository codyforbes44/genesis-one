import { useState, useEffect } from "react";
import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Gift, Users, Trophy, Star } from "lucide-react";
import { RewardsCenter } from "@/components/rewards/RewardsCenter";
import { ReferralTracker } from "@/components/rewards/ReferralTracker";
import { supabase } from "@/integrations/supabase/client";

const Rewards = () => {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUserId(session.user.id);
      }
    });
  }, []);

  return (
    <MemberLayout title="Rewards" description="Earn while you trade">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Hero */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Trophy className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">Rewards & Referrals</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Earn While You Trade
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get rewarded for platform activity and invite friends to earn passive income
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Gift className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Trading Rewards</h3>
                <p className="text-xs text-muted-foreground">Earn on every swap</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Referral Bonus</h3>
                <p className="text-xs text-muted-foreground">10% of fees</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Star className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Level Up</h3>
                <p className="text-xs text-muted-foreground">Unlock features</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Leaderboards</h3>
                <p className="text-xs text-muted-foreground">Compete & win</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        {userId && (
          <Tabs defaultValue="rewards" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="rewards">My Rewards</TabsTrigger>
              <TabsTrigger value="referrals">Referrals</TabsTrigger>
            </TabsList>
            
            <TabsContent value="rewards">
              <RewardsCenter userId={userId} />
            </TabsContent>
            
            <TabsContent value="referrals">
              <ReferralTracker userId={userId} />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </MemberLayout>
  );
};

export default Rewards;
