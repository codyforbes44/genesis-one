import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Users, TrendingUp, Database } from "lucide-react";

export const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    totalMembers: 0,
    totalRequests: 0,
    pendingRequests: 0,
    verifiedWallets: 0,
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [membersRes, requestsRes, pendingRes, walletsRes] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('access_requests').select('id', { count: 'exact', head: true }),
        supabase.from('access_requests').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('blockchain_verifications').select('id', { count: 'exact', head: true }).eq('verified', true),
      ]);

      setAnalytics({
        totalMembers: membersRes.count || 0,
        totalRequests: requestsRes.count || 0,
        pendingRequests: pendingRes.count || 0,
        verifiedWallets: walletsRes.count || 0,
      });
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const stats = [
    {
      title: "Total Members",
      value: analytics.totalMembers,
      icon: Users,
      color: "text-primary",
    },
    {
      title: "Access Requests",
      value: analytics.totalRequests,
      icon: Activity,
      color: "text-secondary",
    },
    {
      title: "Pending Reviews",
      value: analytics.pendingRequests,
      icon: TrendingUp,
      color: "text-accent",
    },
    {
      title: "Verified Wallets",
      value: analytics.verifiedWallets,
      icon: Database,
      color: "text-primary",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <stat.icon className={`w-10 h-10 ${stat.color} opacity-50`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-primary/20 bg-card/50">
        <CardHeader>
          <CardTitle>Genesis One Network Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-primary/10">
              <span className="font-medium">Network Health</span>
              <span className="text-primary font-mono">OPTIMAL</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-primary/10">
              <span className="font-medium">Security Level</span>
              <span className="text-primary font-mono">MAXIMUM</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-primary/10">
              <span className="font-medium">Blockchain Sync</span>
              <span className="text-primary font-mono">100%</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-primary/10">
              <span className="font-medium">Cryptographic Integrity</span>
              <span className="text-primary font-mono">VERIFIED</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
