import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Zap, Timer, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BlockCountdownProps {
  lastBlockTime: number | null;
  expectedBlockTime: number; // in seconds
  chain: string;
  chainColor?: string;
  compact?: boolean;
}

export const BlockCountdown = ({ 
  lastBlockTime, 
  expectedBlockTime, 
  chain,
  chainColor = '#00D4AA',
  compact = false
}: BlockCountdownProps) => {
  const [timeUntilNext, setTimeUntilNext] = useState<number>(expectedBlockTime);
  const [progress, setProgress] = useState(0);
  const [isOverdue, setIsOverdue] = useState(false);

  useEffect(() => {
    if (!lastBlockTime) {
      // If no lastBlockTime, simulate countdown from expected time
      setTimeUntilNext(expectedBlockTime);
      setProgress(0);
      return;
    }

    const updateCountdown = () => {
      const now = Math.floor(Date.now() / 1000);
      const timeSinceLastBlock = now - lastBlockTime;
      const remaining = expectedBlockTime - timeSinceLastBlock;
      
      setIsOverdue(remaining < 0);
      setTimeUntilNext(Math.abs(remaining));
      setProgress(Math.min(((timeSinceLastBlock) / expectedBlockTime) * 100, 100));
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 100); // Update more frequently for smoother animation

    return () => clearInterval(interval);
  }, [lastBlockTime, expectedBlockTime]);

  const formatTime = (seconds: number) => {
    if (isOverdue) return `+${seconds}s overdue`;
    if (seconds <= 0) return 'Imminent!';
    if (seconds < 1) return '<1s';
    if (seconds < 60) return `${Math.floor(seconds)}s`;
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}m ${secs}s`;
  };

  const getProgressColor = () => {
    if (isOverdue) return '#ef4444'; // Red for overdue
    if (progress > 90) return chainColor;
    if (progress > 70) return chainColor;
    return chainColor;
  };

  // Calculate individual digit components for the countdown
  const timeDigits = useMemo(() => {
    const totalSeconds = Math.floor(timeUntilNext);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return {
      mins: mins.toString().padStart(2, '0'),
      secs: secs.toString().padStart(2, '0'),
      tenths: Math.floor((timeUntilNext % 1) * 10).toString()
    };
  }, [timeUntilNext]);

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div 
          className="relative w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${chainColor}20` }}
        >
          {/* Circular progress */}
          <svg className="absolute inset-0 w-8 h-8 -rotate-90">
            <circle
              cx="16"
              cy="16"
              r="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-muted/30"
            />
            <motion.circle
              cx="16"
              cy="16"
              r="14"
              fill="none"
              stroke={getProgressColor()}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={88}
              initial={{ strokeDashoffset: 88 }}
              animate={{ strokeDashoffset: 88 - (88 * Math.min(progress, 100)) / 100 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </svg>
          <Timer className="w-3.5 h-3.5" style={{ color: chainColor }} />
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground">Next block</span>
          <span className="text-sm font-mono font-bold" style={{ color: isOverdue ? '#ef4444' : chainColor }}>
            {formatTime(timeUntilNext)}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-5 overflow-hidden relative">
      {/* Background glow when close to new block */}
      <AnimatePresence>
        {progress > 85 && !isOverdue && (
          <motion.div
            className="absolute inset-0 opacity-20"
            style={{ background: `radial-gradient(circle at center, ${chainColor}, transparent 70%)` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.1, 0.25, 0.1] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div 
              className="flex items-center justify-center w-8 h-8 rounded-lg"
              style={{ backgroundColor: `${chainColor}20` }}
            >
              <Timer className="w-4 h-4" style={{ color: chainColor }} />
            </div>
            <div>
              <span className="text-sm font-medium text-foreground">Next Block</span>
              <span className="text-xs text-muted-foreground ml-2">
                ~{expectedBlockTime}s avg
              </span>
            </div>
          </div>
          
          {/* Live indicator */}
          <div className="flex items-center gap-1.5">
            <motion.div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: isOverdue ? '#ef4444' : chainColor }}
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [1, 0.7, 1]
              }}
              transition={{ 
                duration: progress > 90 ? 0.5 : 1.5, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <span className="text-xs text-muted-foreground">
              {isOverdue ? 'Overdue' : 'Live'}
            </span>
          </div>
        </div>

        {/* Large countdown display */}
        <div className="flex items-center justify-center gap-1 mb-4">
          <AnimatePresence mode="popLayout">
            {!isOverdue && timeUntilNext >= 60 && (
              <>
                <CountdownDigit value={timeDigits.mins[0]} color={chainColor} />
                <CountdownDigit value={timeDigits.mins[1]} color={chainColor} />
                <span className="text-2xl font-bold text-muted-foreground mx-1">:</span>
              </>
            )}
            <CountdownDigit value={timeDigits.secs[0]} color={isOverdue ? '#ef4444' : chainColor} />
            <CountdownDigit value={timeDigits.secs[1]} color={isOverdue ? '#ef4444' : chainColor} />
            <span className="text-lg text-muted-foreground ml-1">.</span>
            <CountdownDigit value={timeDigits.tenths} color={isOverdue ? '#ef4444' : chainColor} small />
          </AnimatePresence>
          <span className="text-sm text-muted-foreground ml-2">
            {isOverdue ? 'overdue' : 'remaining'}
          </span>
        </div>

        {/* Progress bar */}
        <div className="relative h-3 bg-muted/50 rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ 
              background: isOverdue 
                ? 'linear-gradient(90deg, #ef4444, #dc2626)' 
                : `linear-gradient(90deg, ${chainColor}80, ${chainColor})`
            }}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
          
          {/* Shimmer effect */}
          {progress > 80 && !isOverdue && (
            <motion.div
              className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ left: ['-20%', '120%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
          
          {/* Pulse when imminent */}
          {progress > 95 && !isOverdue && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: chainColor }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 0.3, repeat: Infinity }}
            />
          )}
        </div>

        {/* Footer stats */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1">
            {progress > 90 && !isOverdue && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                <Zap className="w-4 h-4 text-accent" />
              </motion.div>
            )}
            <span className="text-xs text-muted-foreground">
              {isOverdue ? 'Block is taking longer than expected' : 
               progress > 90 ? 'Block imminent!' : 
               `${Math.round(progress)}% of expected time`}
            </span>
          </div>
          <span 
            className="text-xs font-mono"
            style={{ color: chainColor }}
          >
            {chain === 'ethereum' ? 'ETH' : 'GEN1'}
          </span>
        </div>
      </div>
    </div>
  );
};

// Individual countdown digit component with flip animation
function CountdownDigit({ value, color, small = false }: { value: string; color: string; small?: boolean }) {
  return (
    <motion.div
      key={value}
      className={cn(
        "flex items-center justify-center rounded-lg font-mono font-bold",
        small ? "w-6 h-8 text-lg" : "w-10 h-12 text-3xl"
      )}
      style={{ 
        backgroundColor: `${color}15`,
        color: color,
        boxShadow: `0 2px 8px ${color}20`
      }}
      initial={{ rotateX: -90, opacity: 0 }}
      animate={{ rotateX: 0, opacity: 1 }}
      exit={{ rotateX: 90, opacity: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {value}
    </motion.div>
  );
}
