import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { Copy, Share2, Users, DollarSign } from "lucide-react";
import { toast } from "sonner";

interface ReferralTrackerProps {
  userId: string;
}

export const ReferralTracker = ({ userId }: ReferralTrackerProps) => {
  const [rewards, setRewards] = useState<any>(null);
  const [referrals, setReferrals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [userId]);

  const loadData = async () => {
    try {
      const { data: rewardsData } = await supabase
        .from("user_rewards")
        .select("*")
        .eq("user_id", userId)
        .single();

      const { data: referralsData } = await supabase
        .from("referrals")
        .select("*")
        .eq("referrer_id", userId)
        .order("created_at", { ascending: false });

      setRewards(rewardsData);
      setReferrals(referralsData || []);
    } catch (error) {
      console.error("Error loading referral data:", error);
    } finally {
      setLoading(false);
    }
  };

  const copyReferralLink = () => {
    const link = `${window.location.origin}?ref=${rewards?.referral_code}`;
    navigator.clipboard.writeText(link);
    toast.success("Referral link copied!");
  };

  const shareReferralLink = async () => {
    const link = `${window.location.origin}?ref=${rewards?.referral_code}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join Genesis One",
          text: "Trade crypto with advanced AI tools and earn rewards!",
          url: link,
        });
      } catch (error) {
        copyReferralLink();
      }
    } else {
      copyReferralLink();
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading referrals...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Referral Link Card */}
      <Card className="p-8 bg-gradient-to-br from-secondary/10 to-accent/10 backdrop-blur-sm border-primary/20">
        <h3 className="text-xl font-bold mb-4">Your Referral Link</h3>
        <div className="flex gap-2 mb-6">
          <Input
            value={`${window.location.origin}?ref=${rewards?.referral_code || "..."}`}
            readOnly
            className="font-mono"
          />
          <Button onClick={copyReferralLink} variant="outline">
            <Copy className="w-4 h-4" />
          </Button>
          <Button onClick={shareReferralLink}>
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Share your link and earn 10% of your referrals' trading fees forever!
        </p>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Referrals</p>
              <p className="text-3xl font-bold">{referrals.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Earned</p>
              <p className="text-3xl font-bold">
                ${referrals.reduce((sum, r) => sum + (parseFloat(r.reward_amount) || 0), 0).toFixed(2)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Referrals List */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <h3 className="font-semibold mb-4">Recent Referrals</h3>
        {referrals.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No referrals yet</p>
            <p className="text-sm text-muted-foreground mt-2">
              Share your link to start earning!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {referrals.map((referral) => (
              <div
                key={referral.id}
                className="flex items-center justify-between p-4 bg-muted/20 rounded-lg"
              >
                <div>
                  <p className="font-medium">Referral #{referral.id.slice(0, 8)}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(referral.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium">${parseFloat(referral.reward_amount).toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground capitalize">{referral.status}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* How It Works */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <h3 className="font-semibold mb-4">How Referrals Work</h3>
        <div className="space-y-3 text-sm">
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              1
            </div>
            <p className="text-muted-foreground">
              Share your unique referral link with friends
            </p>
          </div>
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              2
            </div>
            <p className="text-muted-foreground">
              They sign up and start trading on the platform
            </p>
          </div>
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              3
            </div>
            <p className="text-muted-foreground">
              You earn 10% of their trading fees automatically
            </p>
          </div>
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              4
            </div>
            <p className="text-muted-foreground">
              Rewards are paid out instantly to your account
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
