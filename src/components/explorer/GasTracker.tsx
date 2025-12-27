import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Fuel, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface GasTrackerProps {
  gasPrice: number | null; // in Gwei
  chain: string;
  tps?: number; // For Solana
}

export const GasTracker = ({ gasPrice, chain, tps }: GasTrackerProps) => {
  const [previousPrice, setPreviousPrice] = useState<number | null>(null);
  const [trend, setTrend] = useState<'up' | 'down' | 'stable'>('stable');

  useEffect(() => {
    if (gasPrice === null) return;
    
    if (previousPrice !== null) {
      if (gasPrice > previousPrice * 1.05) {
        setTrend('up');
      } else if (gasPrice < previousPrice * 0.95) {
        setTrend('down');
      } else {
        setTrend('stable');
      }
    }
    
    setPreviousPrice(gasPrice);
  }, [gasPrice, previousPrice]);

  const getGasLevel = (gwei: number) => {
    if (chain !== 'ethereum') return { level: 'N/A', color: 'text-muted-foreground' };
    if (gwei < 20) return { level: 'Low', color: 'text-green-400' };
    if (gwei < 50) return { level: 'Medium', color: 'text-yellow-400' };
    if (gwei < 100) return { level: 'High', color: 'text-orange-400' };
    return { level: 'Very High', color: 'text-red-400' };
  };

  const gasLevel = gasPrice ? getGasLevel(gasPrice) : { level: '--', color: 'text-muted-foreground' };

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-red-400' : trend === 'down' ? 'text-green-400' : 'text-muted-foreground';

  // Solana display
  if (chain === 'solana') {
    return (
      <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Fuel className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Network Stats</span>
        </div>
        <div className="text-2xl font-mono font-bold text-foreground">
          {tps?.toLocaleString() || '--'} <span className="text-sm text-muted-foreground">TPS</span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-sm text-green-400">~0.00025 SOL/tx</span>
          <span className="text-xs text-muted-foreground">Low priority fee</span>
        </div>
      </div>
    );
  }

  // Non-EVM display (Genesis One)
  if (!['ethereum', 'polygon', 'arbitrum', 'base'].includes(chain)) {
    return (
      <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Fuel className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Transaction Fee</span>
        </div>
        <div className="text-2xl font-mono font-bold text-foreground">
          ~0.0001 <span className="text-sm text-muted-foreground">GEN1</span>
        </div>
        <p className="text-xs text-muted-foreground mt-1">Fixed low fees on Genesis One</p>
      </div>
    );
  }

  // EVM chains (Ethereum, Polygon, Arbitrum, Base)

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Fuel className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Gas Price</span>
        </div>
        <div className={`flex items-center gap-1 ${trendColor}`}>
          <TrendIcon className="w-3 h-3" />
          <span className="text-xs">{trend}</span>
        </div>
      </div>

      <div className="flex items-baseline gap-2">
        <motion.span
          key={gasPrice}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-mono font-bold text-foreground"
        >
          {gasPrice?.toFixed(2) || '--'}
        </motion.span>
        <span className="text-sm text-muted-foreground">Gwei</span>
      </div>

      <div className="flex items-center justify-between mt-2">
        <span className={`text-sm font-medium ${gasLevel.color}`}>
          {gasLevel.level}
        </span>
        <span className="text-xs text-muted-foreground">
          {gasPrice ? `~$${((gasPrice * 21000 * 3000) / 1e9).toFixed(2)} per tx` : '--'}
        </span>
      </div>
    </div>
  );
};
