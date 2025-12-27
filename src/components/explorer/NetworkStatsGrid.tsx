import { Card } from "@/components/ui/card";
import { Boxes, ArrowRightLeft, Clock, Cpu, Fuel, Link2, Zap, type LucideIcon } from "lucide-react";
import { ChainType, NetworkStats, CHAIN_CONFIGS } from "@/hooks/useBlockchainData";

interface NetworkStatsGridProps {
  selectedChain: ChainType;
  networkStats: NetworkStats | null;
  isLoading: boolean;
}

interface StatItem {
  label: string;
  value: string;
  icon: LucideIcon;
}

export const NetworkStatsGrid = ({ selectedChain, networkStats, isLoading }: NetworkStatsGridProps) => {
  const config = CHAIN_CONFIGS[selectedChain];
  const isEvm = config?.isEvm;
  
  const getStats = (): StatItem[] => {
    // Solana stats
    if (selectedChain === 'solana') {
      return [
        { label: "Latest Slot", value: networkStats?.latestBlockHeight?.toLocaleString() || "—", icon: Boxes },
        { label: "TPS", value: networkStats?.tps?.toLocaleString() || "—", icon: Zap },
        { label: "Avg Block Time", value: networkStats?.avgBlockTime || "—", icon: Clock },
        { label: "Transactions", value: networkStats?.totalTransactions || "—", icon: ArrowRightLeft }
      ];
    }
    
    // EVM chains (Ethereum, Polygon, Arbitrum, Base)
    if (isEvm) {
      return [
        { label: "Latest Block", value: networkStats?.latestBlockHeight?.toLocaleString() || "—", icon: Boxes },
        { label: "Gas Price", value: networkStats?.gasPrice ? `${networkStats.gasPrice.toFixed(1)} Gwei` : "—", icon: Fuel },
        { label: "Avg Block Time", value: networkStats?.avgBlockTime || "—", icon: Clock },
        { label: "Chain ID", value: networkStats?.chainId?.toString() || "—", icon: Link2 }
      ];
    }
    
    // Genesis One / other chains
    return [
      { label: "Latest Block", value: networkStats?.latestBlockHeight?.toLocaleString() || "—", icon: Boxes },
      { label: "Transactions", value: networkStats?.totalTransactions || "—", icon: ArrowRightLeft },
      { label: "Avg Block Time", value: networkStats?.avgBlockTime || "—", icon: Clock },
      { label: "Network Hashrate", value: networkStats?.networkHashrate || "—", icon: Cpu }
    ];
  };

  const stats = getStats();

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
      {stats.map((stat, i) => (
        <Card key={i} className="p-4 bg-card/50 backdrop-blur-sm border-primary/20 text-center">
          <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary" />
          <div className="text-xs text-muted-foreground">{stat.label}</div>
          <div className="text-xl font-bold text-foreground">{isLoading ? "—" : stat.value}</div>
        </Card>
      ))}
    </div>
  );
};