import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Cpu, Globe, Activity, Clock, Pickaxe, Server, TrendingUp, Boxes, ExternalLink, Users } from "lucide-react";

const Network = () => {
  const [timeToHalving, setTimeToHalving] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Simulated testnet metrics (will be replaced with live data post-launch)
  const [metrics, setMetrics] = useState({
    blockHeight: 0,
    hashrate: "0 H/s",
    activeNodes: 0,
    totalMined: "0",
    difficulty: "0",
    avgBlockTime: "10.0s"
  });

  useEffect(() => {
    // Simulate incrementing block height for demo
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        blockHeight: prev.blockHeight + 1,
        activeNodes: 12 + Math.floor(Math.random() * 5),
        hashrate: `${(Math.random() * 100).toFixed(2)} TH/s`,
        totalMined: ((prev.blockHeight + 1) * 50).toLocaleString(),
        avgBlockTime: `${(9.5 + Math.random()).toFixed(1)}s`
      }));
    }, 10000);

    // Calculate time to next halving (every 210,000 blocks at 10s = ~24 days)
    const halvingInterval = setInterval(() => {
      const blocksPerHalving = 210000;
      const blocksUntilHalving = blocksPerHalving - (metrics.blockHeight % blocksPerHalving);
      const secondsUntilHalving = blocksUntilHalving * 10;
      
      const days = Math.floor(secondsUntilHalving / 86400);
      const hours = Math.floor((secondsUntilHalving % 86400) / 3600);
      const minutes = Math.floor((secondsUntilHalving % 3600) / 60);
      const seconds = secondsUntilHalving % 60;
      
      setTimeToHalving({ days, hours, minutes, seconds });
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(halvingInterval);
    };
  }, [metrics.blockHeight]);

  const networkStats = [
    {
      title: "Block Height",
      value: metrics.blockHeight.toLocaleString(),
      icon: Boxes,
      color: "text-primary",
      bgColor: "bg-primary/10",
      description: "Current block number"
    },
    {
      title: "Network Hashrate",
      value: metrics.hashrate,
      icon: Pickaxe,
      color: "text-accent",
      bgColor: "bg-accent/10",
      description: "Total mining power"
    },
    {
      title: "Active Nodes",
      value: metrics.activeNodes.toString(),
      icon: Server,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      description: "Full nodes online"
    },
    {
      title: "GEN1 Mined",
      value: metrics.totalMined,
      icon: TrendingUp,
      color: "text-primary",
      bgColor: "bg-primary/10",
      description: "Total coins in circulation"
    },
    {
      title: "Avg Block Time",
      value: metrics.avgBlockTime,
      icon: Clock,
      color: "text-accent",
      bgColor: "bg-accent/10",
      description: "Target: 10 seconds"
    },
    {
      title: "Network Status",
      value: "TESTNET",
      icon: Activity,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      description: "Pre-mainnet phase"
    }
  ];

  const bootnodes = [
    { region: "North America", location: "US East", status: "online" },
    { region: "Europe", location: "Frankfurt", status: "online" },
    { region: "Asia Pacific", location: "Singapore", status: "online" },
    { region: "South America", location: "São Paulo", status: "online" }
  ];

  return (
    <MainLayout showParticles>
      <div className="pt-16 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">
              <Activity className="w-3 h-3 mr-1" />
              NETWORK EXPLORER
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Genesis One Network
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Live blockchain metrics and network status
            </p>
          </div>

          {/* Halving Countdown */}
          <Card className="mb-12 p-8 bg-gradient-to-br from-secondary/10 to-primary/5 border-2 border-secondary/30">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-6">Time Until Next Halving</h2>
              <div className="grid grid-cols-4 gap-4 max-w-md mx-auto mb-4">
                <div className="p-4 rounded-lg bg-background/50 border border-secondary/30">
                  <div className="text-3xl font-bold text-secondary">{timeToHalving.days}</div>
                  <div className="text-xs text-muted-foreground">Days</div>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-secondary/30">
                  <div className="text-3xl font-bold text-secondary">{timeToHalving.hours}</div>
                  <div className="text-xs text-muted-foreground">Hours</div>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-secondary/30">
                  <div className="text-3xl font-bold text-secondary">{timeToHalving.minutes}</div>
                  <div className="text-xs text-muted-foreground">Minutes</div>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-secondary/30">
                  <div className="text-3xl font-bold text-secondary">{timeToHalving.seconds}</div>
                  <div className="text-xs text-muted-foreground">Seconds</div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Block reward halves every 210,000 blocks (~24 days)
              </p>
            </div>
          </Card>

          {/* Network Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {networkStats.map((stat, index) => (
              <Card
                key={index}
                className="border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {stat.title}
                      </p>
                      <p className={`text-3xl font-bold ${stat.color}`}>
                        {stat.value}
                      </p>
                    </div>
                    <div className={`w-14 h-14 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                      <stat.icon className={`w-7 h-7 ${stat.color}`} />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Bootnodes */}
          <Card className="mb-12 border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                Global Bootnodes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {bootnodes.map((node, i) => (
                  <div key={i} className="p-4 rounded-lg bg-background/50 border border-primary/20 hover:border-primary/40 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-foreground">{node.region}</span>
                      <span className="flex items-center gap-1 text-xs">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-primary">Online</span>
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{node.location}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Network Description */}
          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm mb-12">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-primary" />
                About the Network
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Genesis One operates as a fully decentralized Proof-of-Work blockchain, 
                built on Substrate with SHA-256 mining. No pre-mine, no admin keys, no exceptions.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="p-4 rounded-lg bg-background/50 border border-primary/10">
                  <h3 className="font-semibold text-foreground mb-2">Fair Launch</h3>
                  <p className="text-sm">100% mined. No insider allocation.</p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-primary/10">
                  <h3 className="font-semibold text-foreground mb-2">Permissionless</h3>
                  <p className="text-sm">Anyone can mine, validate, or build.</p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-primary/10">
                  <h3 className="font-semibold text-foreground mb-2">Immutable</h3>
                  <p className="text-sm">No upgrade keys. Code is final.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTAs */}
          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <Server className="w-5 h-5 mr-2" />
                Run a Node
              </Button>
              <Button size="lg" variant="outline" className="border-accent/50 text-accent hover:bg-accent/10">
                <ExternalLink className="w-5 h-5 mr-2" />
                Block Explorer
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Network;
