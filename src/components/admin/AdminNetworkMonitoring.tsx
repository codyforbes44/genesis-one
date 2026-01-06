import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Server, Wifi, Clock, Cpu, HardDrive } from "lucide-react";
import { useEffect, useState } from "react";

interface NodeStatus {
  id: string;
  name: string;
  region: string;
  status: "online" | "degraded" | "offline";
  latency: number;
  cpu: number;
  memory: number;
  uptime: string;
}

// Simulated node data
const mockNodes: NodeStatus[] = [
  { id: "1", name: "Node-US-East-1", region: "US East", status: "online", latency: 12, cpu: 45, memory: 62, uptime: "99.99%" },
  { id: "2", name: "Node-US-West-1", region: "US West", status: "online", latency: 18, cpu: 38, memory: 55, uptime: "99.98%" },
  { id: "3", name: "Node-EU-Central-1", region: "EU Central", status: "online", latency: 45, cpu: 52, memory: 71, uptime: "99.97%" },
  { id: "4", name: "Node-Asia-1", region: "Asia Pacific", status: "degraded", latency: 89, cpu: 78, memory: 84, uptime: "99.85%" },
];

export const AdminNetworkMonitoring = () => {
  const [nodes, setNodes] = useState<NodeStatus[]>(mockNodes);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(node => ({
        ...node,
        latency: Math.max(5, node.latency + Math.floor(Math.random() * 10 - 5)),
        cpu: Math.max(10, Math.min(95, node.cpu + Math.floor(Math.random() * 10 - 5))),
        memory: Math.max(20, Math.min(90, node.memory + Math.floor(Math.random() * 6 - 3))),
      })));
      setLastUpdated(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: NodeStatus["status"]) => {
    switch (status) {
      case "online": return "bg-emerald-500";
      case "degraded": return "bg-yellow-500";
      case "offline": return "bg-destructive";
    }
  };

  const getStatusBadge = (status: NodeStatus["status"]) => {
    switch (status) {
      case "online": return <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Online</Badge>;
      case "degraded": return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Degraded</Badge>;
      case "offline": return <Badge variant="destructive">Offline</Badge>;
    }
  };

  const onlineNodes = nodes.filter(n => n.status === "online").length;
  const avgLatency = Math.round(nodes.reduce((sum, n) => sum + n.latency, 0) / nodes.length);

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-primary/20 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10">
                <Server className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{onlineNodes}/{nodes.length}</p>
                <p className="text-xs text-muted-foreground">Nodes Online</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Wifi className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{avgLatency}ms</p>
                <p className="text-xs text-muted-foreground">Avg Latency</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/10">
                <Activity className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">99.95%</p>
                <p className="text-xs text-muted-foreground">Network Uptime</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Clock className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{lastUpdated.toLocaleTimeString()}</p>
                <p className="text-xs text-muted-foreground">Last Updated</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Node Status Grid */}
      <Card className="border-primary/20 bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="w-5 h-5 text-primary" />
            Network Nodes
          </CardTitle>
          <CardDescription>Real-time status of all network nodes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {nodes.map(node => (
              <div 
                key={node.id}
                className="p-4 rounded-lg border border-primary/10 bg-background/50 hover:border-primary/30 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(node.status)} animate-pulse`} />
                    <div>
                      <p className="font-medium">{node.name}</p>
                      <p className="text-sm text-muted-foreground">{node.region}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    {getStatusBadge(node.status)}
                    
                    <div className="flex items-center gap-1 text-sm">
                      <Wifi className="w-4 h-4 text-muted-foreground" />
                      <span>{node.latency}ms</span>
                    </div>

                    <div className="flex items-center gap-1 text-sm">
                      <Cpu className="w-4 h-4 text-muted-foreground" />
                      <span>{node.cpu}%</span>
                    </div>

                    <div className="flex items-center gap-1 text-sm">
                      <HardDrive className="w-4 h-4 text-muted-foreground" />
                      <span>{node.memory}%</span>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      Uptime: {node.uptime}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
