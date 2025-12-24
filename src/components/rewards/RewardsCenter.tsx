import { useState, useEffect, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { Trophy, Star, Gift, TrendingUp, AlertCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { CardSkeleton } from "@/components/ui/loading-skeleton";

interface RewardsCenterProps {
  userId: string;
}

export const RewardsCenter = ({ userId }: RewardsCenterProps) => {
  const [rewards, setRewards] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadRewards = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from("user_rewards")
        .select("*")
        .eq("user_id", userId)
        .single();

      if (fetchError && fetchError.code !== "PGRST116") throw fetchError;
      setRewards(data);
    } catch (err) {
      console.error("Error loading rewards:", err);
      setError(err instanceof Error ? err : new Error("Failed to load rewards"));
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadRewards();
  }, [loadRewards]);

  const claimRewards = () => {
    toast.success("Rewards claimed!");
  };

  if (loading) {
    return (
      <div className="space-y-6" role="status" aria-label="Loading rewards">
        <CardSkeleton className="h-48" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <CardSkeleton className="h-32" />
          <CardSkeleton className="h-32" />
          <CardSkeleton className="h-32" />
        </div>
        <CardSkeleton className="h-64" />
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-8 bg-destructive/10 border-destructive/30">
        <div className="flex flex-col items-center text-center gap-4">
          <AlertCircle className="w-12 h-12 text-destructive" aria-hidden="true" />
          <div>
            <h3 className="font-semibold text-lg mb-1">Failed to load rewards</h3>
            <p className="text-sm text-muted-foreground mb-4">{error.message}</p>
          </div>
          <Button onClick={loadRewards} variant="outline" className="gap-2">
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Try Again
          </Button>
        </div>
      </Card>
    );
  }

  const level = rewards?.level || 1;
  const points = rewards?.points || 0;
  const nextLevelPoints = level * 1000;
  const progress = (points / nextLevelPoints) * 100;

  return (
    <div className="space-y-6" role="region" aria-label="Rewards center">
      {/* Level Card */}
      <Card className="p-8 bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm border-primary/20">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <Trophy className="w-8 h-8 text-primary" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Your Level</p>
              <p className="text-3xl font-bold" aria-label={`Level ${level}`}>{level}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Points</p>
            <p className="text-3xl font-bold" aria-label={`${points.toLocaleString()} points`}>
              {points.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress to Level {level + 1}</span>
            <span aria-label={`${points} of ${nextLevelPoints} points`}>{points} / {nextLevelPoints}</span>
          </div>
          <Progress 
            value={progress} 
            className="h-2" 
            aria-label={`${Math.round(progress)}% progress to next level`}
          />
        </div>
      </Card>

      {/* Earnings Summary */}
      <section 
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        aria-label="Earnings summary"
      >
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Star className="w-5 h-5 text-primary" aria-hidden="true" />
            </div>
            <h3 className="font-semibold">Trading Rewards</h3>
          </div>
          <p className="text-2xl font-bold" aria-label={`$${rewards?.total_earned?.toFixed(2) || "0.00"} lifetime earned`}>
            ${rewards?.total_earned?.toFixed(2) || "0.00"}
          </p>
          <p className="text-sm text-muted-foreground">Lifetime Earned</p>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
              <Gift className="w-5 h-5 text-secondary" aria-hidden="true" />
            </div>
            <h3 className="font-semibold">Referral Bonus</h3>
          </div>
          <p className="text-2xl font-bold" aria-label={`${rewards?.referral_count || 0} active referrals`}>
            {rewards?.referral_count || 0}
          </p>
          <p className="text-sm text-muted-foreground">Active Referrals</p>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-accent" aria-hidden="true" />
            </div>
            <h3 className="font-semibold">This Month</h3>
          </div>
          <p className="text-2xl font-bold" aria-label="$0.00 pending rewards">$0.00</p>
          <p className="text-sm text-muted-foreground">Pending Rewards</p>
        </Card>
      </section>

      {/* Rewards Activities */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <h3 className="font-semibold mb-4">Earn More Points</h3>
        <ul className="space-y-3" role="list" aria-label="Ways to earn points">
          <li className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
            <div>
              <p className="font-medium">Complete a swap</p>
              <p className="text-sm text-muted-foreground">+50 points per swap</p>
            </div>
            <Button size="sm" aria-label="Start earning points by completing a swap">Start</Button>
          </li>
          <li className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
            <div>
              <p className="font-medium">Launch a token</p>
              <p className="text-sm text-muted-foreground">+500 points</p>
            </div>
            <Button size="sm" aria-label="Start earning points by launching a token">Start</Button>
          </li>
          <li className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
            <div>
              <p className="font-medium">Refer a friend</p>
              <p className="text-sm text-muted-foreground">+200 points + 10% of their fees</p>
            </div>
            <Button size="sm" aria-label="Share your referral link">Share</Button>
          </li>
          <li className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
            <div>
              <p className="font-medium">Create a trading bot</p>
              <p className="text-sm text-muted-foreground">+300 points</p>
            </div>
            <Button size="sm" aria-label="Start earning points by creating a trading bot">Start</Button>
          </li>
        </ul>
      </Card>

      {/* Claim Button */}
      <Button 
        className="w-full" 
        size="lg" 
        onClick={claimRewards}
        aria-label="Claim all available rewards"
      >
        <Gift className="w-4 h-4 mr-2" aria-hidden="true" />
        Claim Available Rewards
      </Button>
    </div>
  );
};
