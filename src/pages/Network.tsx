import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { ParticleField } from "@/components/ParticleField";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { Users, Globe, Shield, Zap, TrendingUp, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Network = () => {
  const [stats, setStats] = useState({
    totalMembers: 0,
    architects: 0,
    pioneers: 0,
    initiates: 0,
    verifiedWallets: 0
  });

  useEffect(() => {
    fetchNetworkStats();
  }, []);

  const fetchNetworkStats = async () => {
    try {
      const [membersRes, rolesRes, walletsRes] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('user_roles').select('role'),
        supabase.from('blockchain_verifications').select('id', { count: 'exact', head: true }).eq('verified', true)
      ]);

      const roles = rolesRes.data || [];
      setStats({
        totalMembers: membersRes.count || 0,
        architects: roles.filter(r => r.role === 'architect').length,
        pioneers: roles.filter(r => r.role === 'pioneer').length,
        initiates: roles.filter(r => r.role === 'initiate').length,
        verifiedWallets: walletsRes.count || 0
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const networkMetrics = [
    {
      title: "Active Members",
      value: stats.totalMembers,
      icon: Users,
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      title: "Architects",
      value: stats.architects,
      icon: Shield,
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      title: "Pioneers",
      value: stats.pioneers,
      icon: Zap,
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    },
    {
      title: "Initiates",
      value: stats.initiates,
      icon: TrendingUp,
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      title: "Verified Wallets",
      value: stats.verifiedWallets,
      icon: Globe,
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      title: "Network Health",
      value: "OPTIMAL",
      icon: Activity,
      color: "text-primary",
      bgColor: "bg-primary/10"
    }
  ];

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ParticleField />
      <Header />
      
      <div className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">
              <Activity className="w-3 h-3 mr-1" />
              NETWORK STATUS
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Genesis Network
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real-time insights into the cryptographic society
            </p>
          </div>

          {/* Network Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {networkMetrics.map((metric, index) => (
              <Card
                key={index}
                className="border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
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
                    <div className={`w-14 h-14 rounded-xl ${metric.bgColor} flex items-center justify-center`}>
                      <metric.icon className={`w-7 h-7 ${metric.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Network Description */}
          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                About the Network
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                רֵאשִׁית אֶחָד operates as a decentralized network of cryptographic pioneers,
                united by the founder's vision of financial sovereignty and technological freedom.
              </p>
              <p>
                Our network spans the globe, connecting innovators, developers, and visionaries
                who are building the infrastructure for tomorrow's decentralized world.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="p-4 rounded-lg bg-background/50 border border-primary/10">
                  <h3 className="font-semibold text-foreground mb-2">Decentralized</h3>
                  <p className="text-sm">No single point of control or failure</p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-primary/10">
                  <h3 className="font-semibold text-foreground mb-2">Encrypted</h3>
                  <p className="text-sm">Military-grade cryptographic security</p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-primary/10">
                  <h3 className="font-semibold text-foreground mb-2">Transparent</h3>
                  <p className="text-sm">All actions logged on the blockchain</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Network;
