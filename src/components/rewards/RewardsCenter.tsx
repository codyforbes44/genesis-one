import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { Trophy, Star, Gift, TrendingUp } from "lucide-react";
import { toast } from "sonner";

interface RewardsCenterProps {
  userId: string;
}

export const RewardsCenter = ({ userId }: RewardsCenterProps) => {
  const [rewards, setRewards] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRewards();
  }, [userId]);

  const loadRewards = async () => {
    try {
      const { data, error } = await supabase
        .from("user_rewards")
        .select("*")
        .eq("user_id", userId)
        .single();

      if (error && error.code !== "PGRST116") throw error;
      setRewards(data);
    } catch (error) {
      console.error("Error loading rewards:", error);
    } finally {
      setLoading(false);
    }
  };

  const claimRewards = () => {
    toast.success("Rewards claimed!");
  };

  if (loading) {
    return <div className="text-center py-12">Loading rewards...</div>;
  }

  const level = rewards?.level || 1;
  const points = rewards?.points || 0;
  const nextLevelPoints = level * 1000;
  const progress = (points / nextLevelPoints) * 100;

  return (
    <div className="space-y-6">
      {/* Level Card */}
      <Card className="p-8 bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm border-primary/20">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <Trophy className="w-8 h-8 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Your Level</p>
              <p className="text-3xl font-bold">{level}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Points</p>
            <p className="text-3xl font-bold">{points.toLocaleString()}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress to Level {level + 1}</span>
            <span>{points} / {nextLevelPoints}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </Card>

      {/* Earnings Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Star className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold">Trading Rewards</h3>
          </div>
          <p className="text-2xl font-bold">${rewards?.total_earned?.toFixed(2) || "0.00"}</p>
          <p className="text-sm text-muted-foreground">Lifetime Earned</p>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
              <Gift className="w-5 h-5 text-secondary" />
            </div>
            <h3 className="font-semibold">Referral Bonus</h3>
          </div>
          <p className="text-2xl font-bold">{rewards?.referral_count || 0}</p>
          <p className="text-sm text-muted-foreground">Active Referrals</p>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-semibold">This Month</h3>
          </div>
          <p className="text-2xl font-bold">$0.00</p>
          <p className="text-sm text-muted-foreground">Pending Rewards</p>
        </Card>
      </div>

      {/* Rewards Activities */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <h3 className="font-semibold mb-4">Earn More Points</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
            <div>
              <p className="font-medium">Complete a swap</p>
              <p className="text-sm text-muted-foreground">+50 points per swap</p>
            </div>
            <Button size="sm">Start</Button>
          </div>
          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
            <div>
              <p className="font-medium">Launch a token</p>
              <p className="text-sm text-muted-foreground">+500 points</p>
            </div>
            <Button size="sm">Start</Button>
          </div>
          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
            <div>
              <p className="font-medium">Refer a friend</p>
              <p className="text-sm text-muted-foreground">+200 points + 10% of their fees</p>
            </div>
            <Button size="sm">Share</Button>
          </div>
          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
            <div>
              <p className="font-medium">Create a trading bot</p>
              <p className="text-sm text-muted-foreground">+300 points</p>
            </div>
            <Button size="sm">Start</Button>
          </div>
        </div>
      </Card>

      {/* Claim Button */}
      <Button className="w-full" size="lg" onClick={claimRewards}>
        <Gift className="w-4 h-4 mr-2" />
        Claim Available Rewards
      </Button>
    </div>
  );
};
