import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Wifi, WifiOff, TrendingUp, TrendingDown, Minus, Zap, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { ChainType, CHAIN_CONFIGS } from '@/hooks/useBlockchainData';
import { supabase } from '@/integrations/supabase/client';

interface LatencyData {
  current: number;
  average: number;
  min: number;
  max: number;
  history: number[];
  status: 'excellent' | 'good' | 'fair' | 'poor' | 'offline';
  lastCheck: Date;
}

interface NetworkLatencyIndicatorProps {
  selectedChain: ChainType;
  onLatencyUpdate?: (latency: LatencyData) => void;
}

const getLatencyStatus = (ms: number): LatencyData['status'] => {
  if (ms <= 0) return 'offline';
  if (ms < 100) return 'excellent';
  if (ms < 300) return 'good';
  if (ms < 600) return 'fair';
  return 'poor';
};

const getStatusColor = (status: LatencyData['status'], chainColor: string): string => {
  switch (status) {
    case 'excellent': return '#22c55e'; // Green
    case 'good': return chainColor;
    case 'fair': return '#f59e0b'; // Amber
    case 'poor': return '#ef4444'; // Red
    case 'offline': return '#6b7280'; // Gray
  }
};

const getStatusLabel = (status: LatencyData['status']): string => {
  switch (status) {
    case 'excellent': return 'Excellent';
    case 'good': return 'Good';
    case 'fair': return 'Fair';
    case 'poor': return 'Slow';
    case 'offline': return 'Offline';
  }
};

export function NetworkLatencyIndicator({ selectedChain, onLatencyUpdate }: NetworkLatencyIndicatorProps) {
  const [latencyData, setLatencyData] = useState<LatencyData>({
    current: 0,
    average: 0,
    min: Infinity,
    max: 0,
    history: [],
    status: 'offline',
    lastCheck: new Date()
  });
  const [isChecking, setIsChecking] = useState(false);

  const chainConfig = CHAIN_CONFIGS[selectedChain];
  const statusColor = getStatusColor(latencyData.status, chainConfig.color);

  const measureLatency = useCallback(async () => {
    setIsChecking(true);
    const startTime = performance.now();
    
    try {
      // Make a lightweight RPC call to measure latency
      const { data, error } = await supabase.functions.invoke('blockchain-query', {
        body: { action: 'getNetworkStats', chain: selectedChain }
      });
      
      const endTime = performance.now();
      const latency = Math.round(endTime - startTime);
      
      if (error || !data?.success) {
        throw new Error('Request failed');
      }

      setLatencyData(prev => {
        const newHistory = [...prev.history.slice(-29), latency]; // Keep last 30 measurements
        const validHistory = newHistory.filter(v => v > 0);
        const avg = validHistory.length > 0 
          ? Math.round(validHistory.reduce((a, b) => a + b, 0) / validHistory.length)
          : latency;
        
        const newData: LatencyData = {
          current: latency,
          average: avg,
          min: Math.min(prev.min === Infinity ? latency : prev.min, latency),
          max: Math.max(prev.max, latency),
          history: newHistory,
          status: getLatencyStatus(latency),
          lastCheck: new Date()
        };
        
        onLatencyUpdate?.(newData);
        return newData;
      });
    } catch (err) {
      console.error('Latency check failed:', err);
      setLatencyData(prev => ({
        ...prev,
        current: 0,
        status: 'offline',
        lastCheck: new Date()
      }));
    } finally {
      setIsChecking(false);
    }
  }, [selectedChain, onLatencyUpdate]);

  // Initial measurement and periodic updates
  useEffect(() => {
    // Reset on chain change
    setLatencyData({
      current: 0,
      average: 0,
      min: Infinity,
      max: 0,
      history: [],
      status: 'offline',
      lastCheck: new Date()
    });
    
    measureLatency();
    const interval = setInterval(measureLatency, 15000); // Check every 15 seconds
    
    return () => clearInterval(interval);
  }, [selectedChain, measureLatency]);

  const trend = latencyData.history.length >= 2 
    ? latencyData.history[latencyData.history.length - 1] - latencyData.history[latencyData.history.length - 2]
    : 0;

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-5 overflow-hidden relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div 
            className="flex items-center justify-center w-8 h-8 rounded-lg"
            style={{ backgroundColor: `${statusColor}20` }}
          >
            <Activity className="w-4 h-4" style={{ color: statusColor }} />
          </div>
          <div>
            <span className="text-sm font-medium text-foreground">Network Latency</span>
            <span className="text-xs text-muted-foreground ml-2">{chainConfig.name}</span>
          </div>
        </div>
        
        {/* Status badge */}
        <Badge 
          variant="outline" 
          className="text-xs py-0.5"
          style={{ 
            borderColor: `${statusColor}40`,
            backgroundColor: `${statusColor}10`,
            color: statusColor 
          }}
        >
          {latencyData.status === 'offline' ? (
            <WifiOff className="w-3 h-3 mr-1" />
          ) : (
            <Wifi className="w-3 h-3 mr-1" />
          )}
          {getStatusLabel(latencyData.status)}
        </Badge>
      </div>

      {/* Main latency display */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-baseline gap-1">
          <AnimatePresence mode="wait">
            <motion.span
              key={latencyData.current}
              className="text-4xl font-mono font-bold"
              style={{ color: statusColor }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {latencyData.current > 0 ? latencyData.current : '—'}
            </motion.span>
          </AnimatePresence>
          <span className="text-lg text-muted-foreground">ms</span>
          
          {/* Trend indicator */}
          {latencyData.history.length >= 2 && latencyData.current > 0 && (
            <motion.div
              className="ml-2 flex items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              {Math.abs(trend) < 20 ? (
                <Minus className="w-4 h-4 text-muted-foreground" />
              ) : trend > 0 ? (
                <TrendingUp className="w-4 h-4 text-destructive" />
              ) : (
                <TrendingDown className="w-4 h-4 text-green-500" />
              )}
            </motion.div>
          )}
        </div>

        {/* Checking indicator */}
        {isChecking && (
          <motion.div
            className="flex items-center gap-1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: chainConfig.color }}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
            <span className="text-xs text-muted-foreground">Checking</span>
          </motion.div>
        )}
      </div>

      {/* Latency graph visualization */}
      <div className="h-12 flex items-end gap-0.5 mb-4">
        {latencyData.history.map((value, index) => {
          const maxDisplay = Math.max(...latencyData.history, 300);
          const height = value > 0 ? Math.max((value / maxDisplay) * 100, 10) : 5;
          const barStatus = getLatencyStatus(value);
          const barColor = getStatusColor(barStatus, chainConfig.color);
          
          return (
            <motion.div
              key={index}
              className="flex-1 rounded-t-sm min-w-[3px]"
              style={{ 
                backgroundColor: barColor,
                opacity: index === latencyData.history.length - 1 ? 1 : 0.5 + (index / latencyData.history.length) * 0.5
              }}
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{ duration: 0.3, delay: index * 0.01 }}
            />
          );
        })}
        
        {/* Fill remaining slots with placeholder bars */}
        {Array.from({ length: Math.max(0, 30 - latencyData.history.length) }).map((_, i) => (
          <div
            key={`placeholder-${i}`}
            className="flex-1 h-1 rounded-t-sm bg-muted/30 min-w-[3px]"
          />
        ))}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <span className="text-xs text-muted-foreground block">Average</span>
          <span className="text-sm font-mono font-medium" style={{ color: chainConfig.color }}>
            {latencyData.average > 0 ? `${latencyData.average}ms` : '—'}
          </span>
        </div>
        <div>
          <span className="text-xs text-muted-foreground block">Min</span>
          <span className="text-sm font-mono font-medium text-green-500">
            {latencyData.min !== Infinity ? `${latencyData.min}ms` : '—'}
          </span>
        </div>
        <div>
          <span className="text-xs text-muted-foreground block">Max</span>
          <span className="text-sm font-mono font-medium text-amber-500">
            {latencyData.max > 0 ? `${latencyData.max}ms` : '—'}
          </span>
        </div>
      </div>

      {/* Warning for high latency */}
      <AnimatePresence>
        {latencyData.status === 'poor' && (
          <motion.div
            className="mt-4 flex items-center gap-2 p-2 rounded-lg bg-destructive/10 border border-destructive/20"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <AlertTriangle className="w-4 h-4 text-destructive" />
            <span className="text-xs text-destructive">High latency may cause delays</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
