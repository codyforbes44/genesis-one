import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Users, Copy, Gift, TrendingUp, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
  const referralLink = referralData
    ? `${window.location.origin}/request-access?ref=${referralData.referral_code}`
    : "";

  useEffect(() => {
    const fetchReferralData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: rewards } = await supabase
        .from("user_rewards")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (rewards) setReferralData(rewards);

      const { data: referralList } = await supabase
        .from("referrals")
        .select("*")
        .eq("referrer_id", user.id)
        .order("created_at", { ascending: false });

      if (referralList) setReferrals(referralList);
    };

    fetchReferralData();
  }, []);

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

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Referrals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{referralData?.referral_count || 0}</div>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Earned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-500">
              ${referralData?.total_earned?.toLocaleString() || 0}
            </div>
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
            <div className="text-3xl font-bold text-secondary">
              {referralData?.points || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Referral Link */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Your Referral Link
          </CardTitle>
          <CardDescription>
            Share this link to earn rewards when new members join
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input value={referralLink} readOnly className="flex-1" />
            <Button onClick={copyReferralLink} variant="outline">
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
          </div>
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Gift className="w-4 h-4 text-primary" />
              Referral Rewards
            </h4>
            <ul className="text-sm text-muted-foreground space-y-1">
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
              <TrendingUp className="w-5 h-5 text-primary" />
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
                  )}
                  %
                </span>
              </div>
              <div className="h-2 bg-secondary/20 rounded-full overflow-hidden">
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
            <div className="text-center py-8 text-muted-foreground">
              No referrals yet. Share your link to get started!
            </div>
          ) : (
            <div className="space-y-3">
              {referrals.slice(0, 5).map((referral) => (
                <div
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
                    />
                    <div>
                      <div className="font-medium text-sm">
                        Referral #{referral.id.slice(0, 8)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(referral.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-green-500">
                      +${referral.reward_amount?.toLocaleString() || 0}
                    </div>
                    <Badge
                      variant={referral.status === "completed" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {referral.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
