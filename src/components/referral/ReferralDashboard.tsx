import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Users, Copy, Gift, TrendingUp, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { CardSkeleton } from "@/components/ui/loading-skeleton";

interface ReferralData {
  referral_code: string;
  referral_count: number;
  total_earned: number;
  level: number;
  points: number;
}

interface Referral {
  id: string;
  referred_id: string;
  created_at: string;
  status: string;
  reward_amount: number;
}

export const ReferralDashboard = () => {
  const { toast } = useToast();
  const [referralData, setReferralData] = useState<ReferralData | null>(null);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  const referralLink = referralData
    ? `${window.location.origin}/request-access?ref=${referralData.referral_code}`
    : "";

  const fetchReferralData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data: rewards, error: rewardsError } = await supabase
        .from("user_rewards")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (rewardsError && rewardsError.code !== "PGRST116") throw rewardsError;
      if (rewards) setReferralData(rewards);

      const { data: referralList, error: referralError } = await supabase
        .from("referrals")
        .select("*")
        .eq("referrer_id", user.id)
        .order("created_at", { ascending: false });

      if (referralError) throw referralError;
      if (referralList) setReferrals(referralList);
    } catch (err) {
      console.error("Error loading referral data:", err);
      setError(err instanceof Error ? err : new Error("Failed to load referral data"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReferralData();
  }, [fetchReferralData]);

  const copyReferralLink = () => {
    navigator.clipboard.writeText(referralLink);
    toast({
      title: "Link Copied!",
      description: "Your referral link has been copied to clipboard.",
    });
  };

  const tiers = [
    { level: 1, name: "Bronze", minReferrals: 0, reward: "$500" },
    { level: 2, name: "Silver", minReferrals: 5, reward: "$1,000" },
    { level: 3, name: "Gold", minReferrals: 10, reward: "$2,500" },
    { level: 4, name: "Platinum", minReferrals: 25, reward: "$5,000" },
    { level: 5, name: "Diamond", minReferrals: 50, reward: "$10,000" },
  ];

  const currentTier = tiers.find((t) => t.level === (referralData?.level || 1));
  const nextTier = tiers.find((t) => t.level === (referralData?.level || 1) + 1);

  if (loading) {
    return (
      <div className="space-y-6" role="status" aria-label="Loading referral dashboard">
        <div className="grid md:grid-cols-4 gap-4">
          <CardSkeleton className="h-24" />
          <CardSkeleton className="h-24" />
          <CardSkeleton className="h-24" />
          <CardSkeleton className="h-24" />
        </div>
        <CardSkeleton className="h-48" />
        <CardSkeleton className="h-40" />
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
            <h3 className="font-semibold text-lg mb-1">Failed to load referral data</h3>
            <p className="text-sm text-muted-foreground mb-4">{error.message}</p>
          </div>
          <Button onClick={fetchReferralData} variant="outline" className="gap-2">
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Try Again
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6" role="region" aria-label="Referral dashboard">
      {/* Overview Cards */}
      <section 
        className="grid md:grid-cols-4 gap-4"
        aria-label="Referral statistics"
      >
        <Card className="border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Referrals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold" aria-label={`${referralData?.referral_count || 0} total referrals`}>
              {referralData?.referral_count || 0}
            </p>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Earned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-500" aria-label={`$${referralData?.total_earned?.toLocaleString() || 0} total earned`}>
              ${referralData?.total_earned?.toLocaleString() || 0}
            </p>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Current Tier
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant="secondary" className="text-lg px-3 py-1">
              {currentTier?.name || "Bronze"}
            </Badge>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Reward Points
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-secondary" aria-label={`${referralData?.points || 0} reward points`}>
              {referralData?.points || 0}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Referral Link */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" aria-hidden="true" />
            Your Referral Link
          </CardTitle>
          <CardDescription>
            Share this link to earn rewards when new members join
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Label htmlFor="referral-link" className="sr-only">Your referral link</Label>
            <Input 
              id="referral-link"
              value={referralLink} 
              readOnly 
              className="flex-1"
              aria-describedby="referral-link-help"
            />
            <Button 
              onClick={copyReferralLink} 
              variant="outline"
              aria-label="Copy referral link to clipboard"
            >
              <Copy className="w-4 h-4 mr-2" aria-hidden="true" />
              Copy
            </Button>
          </div>
          <p id="referral-link-help" className="sr-only">
            Share this link with others. When they sign up, you'll earn rewards.
          </p>
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Gift className="w-4 h-4 text-primary" aria-hidden="true" />
              Referral Rewards
            </h4>
            <ul className="text-sm text-muted-foreground space-y-1" aria-label="Referral reward tiers">
              <li>• $500 per Initiate tier member</li>
              <li>• $2,000 per Pioneer tier member</li>
              <li>• $10,000 per Architect tier member</li>
              <li>• Bonus rewards at tier milestones</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Progress to Next Tier */}
      {nextTier && (
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" aria-hidden="true" />
              Progress to {nextTier.name}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>
                  {referralData?.referral_count || 0} / {nextTier.minReferrals} referrals
                </span>
                <span className="font-semibold">
                  {Math.round(
                    ((referralData?.referral_count || 0) / nextTier.minReferrals) * 100
                  )}%
                </span>
              </div>
              <div 
                className="h-2 bg-secondary/20 rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={referralData?.referral_count || 0}
                aria-valuemin={0}
                aria-valuemax={nextTier.minReferrals}
                aria-label={`Progress to ${nextTier.name} tier`}
              >
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary transition-all"
                  style={{
                    width: `${Math.min(
                      ((referralData?.referral_count || 0) / nextTier.minReferrals) * 100,
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>
            <Badge variant="outline">
              Next tier bonus: {nextTier.reward}
            </Badge>
          </CardContent>
        </Card>
      )}

      {/* Referral History */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle>Recent Referrals</CardTitle>
          <CardDescription>Track your referral performance</CardDescription>
        </CardHeader>
        <CardContent>
          {referrals.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground" role="status">
              No referrals yet. Share your link to get started!
            </div>
          ) : (
            <ul className="space-y-3" role="list" aria-label="Recent referrals">
              {referrals.slice(0, 5).map((referral) => (
                <li
                  key={referral.id}
                  className="flex items-center justify-between p-3 border border-border/40 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      className={`w-5 h-5 ${
                        referral.status === "completed"
                          ? "text-green-500"
                          : "text-muted-foreground"
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-sm">
                        Referral #{referral.id.slice(0, 8)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        <time dateTime={referral.created_at}>
                          {new Date(referral.created_at).toLocaleDateString()}
                        </time>
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-500">
                      +${referral.reward_amount?.toLocaleString() || 0}
                    </p>
                    <Badge
                      variant={referral.status === "completed" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {referral.status}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
