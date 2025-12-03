import { MemberLayout } from "@/components/layout/MemberLayout";
import { ReferralDashboard } from "@/components/referral/ReferralDashboard";
import { Badge } from "@/components/ui/badge";
import { Gift } from "lucide-react";

const Referrals = () => {
  return (
    <MemberLayout title="Referrals" description="Invite & earn together">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <Badge className="mb-4 px-6 py-2">
            <Gift className="w-4 h-4 mr-2" />
            Referral Program
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Earn Together
            </span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Invite elite investors to join רֵאשִׁית אֶחָד and earn substantial rewards
          </p>
        </div>

        <ReferralDashboard />
      </div>
    </MemberLayout>
  );
};

export default Referrals;
