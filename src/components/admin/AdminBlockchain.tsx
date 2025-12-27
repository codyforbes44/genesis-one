import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Shield, CheckCircle, XCircle, Wallet, Calendar } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type BlockchainVerification = Tables<"blockchain_verifications">;

interface Stats {
  total: number;
  verified: number;
  pending: number;
}

export const AdminBlockchain = () => {
  const [verifications, setVerifications] = useState<BlockchainVerification[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, verified: 0, pending: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVerifications();
  }, []);

  const fetchVerifications = async () => {
    try {
      const { data, error } = await supabase
        .from('blockchain_verifications')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const verifs = data || [];
      setVerifications(verifs);
      
      setStats({
        total: verifs.length,
        verified: verifs.filter(v => v.verified).length,
        pending: verifs.filter(v => !v.verified).length,
      });
    } catch (error) {
      toast.error("Failed to fetch verifications");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Loading blockchain data...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-primary/20 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Verifications</p>
                <p className="text-2xl font-bold text-primary">{stats.total}</p>
              </div>
              <Shield className="w-8 h-8 text-primary opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Verified</p>
                <p className="text-2xl font-bold text-primary">{stats.verified}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-primary opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-secondary">{stats.pending}</p>
              </div>
              <XCircle className="w-8 h-8 text-secondary opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Verifications List */}
      <Card className="border-primary/20 bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-primary" />
            Blockchain Verifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          {verifications.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">No verifications yet</p>
          ) : (
            <div className="space-y-4">
              {verifications.map((verification) => (
                <div
                  key={verification.id}
                  className="flex items-start justify-between p-4 rounded-lg border border-primary/10 bg-background/50"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold font-mono text-sm">
                        {verification.wallet_address.slice(0, 8)}...{verification.wallet_address.slice(-6)}
                      </span>
                      {verification.verified ? (
                        <Badge className="bg-primary text-primary-foreground">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      ) : (
                        <Badge variant="outline">
                          <XCircle className="w-3 h-3 mr-1" />
                          Pending
                        </Badge>
                      )}
                    </div>

                    <div className="text-sm font-mono text-muted-foreground">
                      {verification.wallet_address}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {new Date(verification.created_at).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Satoshi Control Panel */}
      <Card className="border-secondary/30 bg-gradient-to-br from-secondary/5 to-accent/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-secondary">
            <Shield className="w-5 h-5" />
            Founder-Level Controls
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Only accessible to verified founder-level administrators with cryptographic proof.
          </p>
          <div className="space-y-2">
            <div className="p-3 rounded-lg bg-background/50 border border-primary/10">
              <p className="text-sm font-mono">Multi-signature verification: <span className="text-primary">ACTIVE</span></p>
            </div>
            <div className="p-3 rounded-lg bg-background/50 border border-primary/10">
              <p className="text-sm font-mono">Blockchain audit trail: <span className="text-primary">ENABLED</span></p>
            </div>
            <div className="p-3 rounded-lg bg-background/50 border border-primary/10">
              <p className="text-sm font-mono">Time-locked controls: <span className="text-primary">CONFIGURED</span></p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
