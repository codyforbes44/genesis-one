import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap } from 'lucide-react';

interface BlockCountdownProps {
  lastBlockTime: number | null;
  expectedBlockTime: number; // in seconds
  chain: string;
}

export const BlockCountdown = ({ lastBlockTime, expectedBlockTime, chain }: BlockCountdownProps) => {
  const [timeUntilNext, setTimeUntilNext] = useState<number>(expectedBlockTime);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!lastBlockTime) return;

    const updateCountdown = () => {
      const now = Math.floor(Date.now() / 1000);
      const timeSinceLastBlock = now - lastBlockTime;
      const remaining = Math.max(0, expectedBlockTime - timeSinceLastBlock);
      
      setTimeUntilNext(remaining);
      setProgress(((expectedBlockTime - remaining) / expectedBlockTime) * 100);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [lastBlockTime, expectedBlockTime]);

  const formatTime = (seconds: number) => {
    if (seconds <= 0) return 'Any moment...';
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Next Block</span>
        </div>
        <span className="text-xs text-muted-foreground">
          {chain === 'ethereum' ? '~12s blocks' : '~6s blocks'}
        </span>
      </div>

      <div className="relative h-2 bg-muted rounded-full overflow-hidden mb-2">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(progress, 100)}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
        {progress > 90 && (
          <motion.div
            className="absolute inset-y-0 left-0 w-full bg-primary/30"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          {progress > 90 && (
            <Zap className="w-3 h-3 text-accent animate-pulse" />
          )}
          <span className="text-lg font-mono font-bold text-foreground">
            {formatTime(timeUntilNext)}
          </span>
        </div>
        <span className="text-xs text-muted-foreground">
          {Math.round(progress)}% complete
        </span>
      </div>
    </div>
  );
};
