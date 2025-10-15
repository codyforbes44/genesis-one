import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, FileText, Shield, Key, TrendingUp, Activity } from "lucide-react";

export const AdminOverview = () => {
  const [stats, setStats] = useState({
    totalMembers: 0,
    pendingRequests: 0,
    verifiedWallets: 0,
    configuredAPIs: 0,
    recentActions: 0
  });

  useEffect(() => {
    fetchOverviewStats();
  }, []);

  const fetchOverviewStats = async () => {
    try {
      const [members, requests, wallets, apis, actions] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('access_requests').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('blockchain_verifications').select('id', { count: 'exact', head: true }).eq('verified', true),
        supabase.from('api_services').select('id', { count: 'exact', head: true }).eq('is_configured', true),
        supabase.from('admin_actions').select('id', { count: 'exact', head: true })
      ]);

      setStats({
        totalMembers: members.count || 0,
        pendingRequests: requests.count || 0,
        verifiedWallets: wallets.count || 0,
        configuredAPIs: apis.count || 0,
        recentActions: actions.count || 0
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const metrics = [
    { title: "Total Members", value: stats.totalMembers, icon: Users, color: "text-primary" },
    { title: "Pending Requests", value: stats.pendingRequests, icon: FileText, color: "text-secondary" },
    { title: "Verified Wallets", value: stats.verifiedWallets, icon: Shield, color: "text-primary" },
    { title: "Configured APIs", value: stats.configuredAPIs, icon: Key, color: "text-accent" },
    { title: "Admin Actions", value: stats.recentActions, icon: Activity, color: "text-primary" },
    { title: "Growth Rate", value: "+12%", icon: TrendingUp, color: "text-primary" }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Dashboard Overview</h2>
        <p className="text-muted-foreground">
          Welcome to the Genesis One Command Center
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <Card
            key={index}
            className="border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-all"
          >
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {metric.title}
                  </p>
                  <p className={`text-3xl font-bold ${metric.color}`}>
                    {metric.value}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <metric.icon className={`w-6 h-6 ${metric.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-primary/20 bg-card/50">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <button className="w-full p-3 text-left rounded-lg hover:bg-primary/5 transition-colors border border-primary/10">
              Review pending access requests
            </button>
            <button className="w-full p-3 text-left rounded-lg hover:bg-primary/5 transition-colors border border-primary/10">
              Configure new API keys
            </button>
            <button className="w-full p-3 text-left rounded-lg hover:bg-primary/5 transition-colors border border-primary/10">
              View blockchain verifications
            </button>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-card/50">
          <CardHeader>
            <CardTitle>System Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
              <span className="text-sm">Network Health</span>
              <span className="text-sm font-mono text-primary">OPTIMAL</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
              <span className="text-sm">Security Level</span>
              <span className="text-sm font-mono text-primary">MAXIMUM</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
              <span className="text-sm">API Uptime</span>
              <span className="text-sm font-mono text-primary">99.9%</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
