import { motion } from "framer-motion";
import { ChainType, CHAIN_CONFIGS, OFFLINE_CHAINS } from "@/hooks/useBlockchainData";
import { Check, Zap, Wifi, WifiOff, Loader2, Activity, Clock, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

// Import chain logos
import ethereumLogo from "@/assets/chains/ethereum.svg";
import polygonLogo from "@/assets/chains/polygon.svg";
import arbitrumLogo from "@/assets/chains/arbitrum.svg";
import baseLogo from "@/assets/chains/base.png";
import solanaLogo from "@/assets/chains/solana.svg";

interface NetworkHealth {
  isConnected: boolean;
  isSyncing: boolean;
  latestBlock?: number;
  blockTime?: string;
  lastUpdate?: Date;
}

interface ChainSelectorProps {
  selectedChain: ChainType;
  onChainChange: (chain: ChainType) => void;
  isLoading?: boolean;
  networkHealth?: NetworkHealth;
  error?: string | null;
}

// Chain logos mapping
const chainLogos: Record<ChainType, string | null> = {
  ethereum: ethereumLogo,
  polygon: polygonLogo,
  arbitrum: arbitrumLogo,
  base: baseLogo,
  solana: solanaLogo,
  genesis: null // Uses icon fallback
};

const chainDescriptions: Record<ChainType, string> = {
  ethereum: "Mainnet",
  polygon: "PoS L2",
  arbitrum: "L2 Rollup",
  base: "Coinbase L2",
  solana: "Mainnet",
  genesis: "Testnet"
};

function NetworkHealthIndicator({ 
  health, 
  isActive, 
  chainColor,
  error 
}: { 
  health?: NetworkHealth; 
  isActive: boolean; 
  chainColor: string;
  error?: string | null;
}) {
  if (!isActive) return null;

  const hasError = !!error;
  const isSyncing = health?.isSyncing ?? false;

  return (
    <motion.div
      className="flex flex-wrap items-center justify-center gap-2 mt-3"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      {/* Connection Status */}
      <Badge 
        variant="outline" 
        className={cn(
          "text-xs py-0.5 px-2",
          hasError 
            ? "bg-destructive/10 text-destructive border-destructive/30" 
            : "bg-primary/10 border-primary/30"
        )}
        style={!hasError ? { color: chainColor, borderColor: `${chainColor}40` } : undefined}
      >
        {hasError ? (
          <>
            <WifiOff className="w-3 h-3 mr-1" />
            <span>Offline</span>
          </>
        ) : isSyncing ? (
          <>
            <Loader2 className="w-3 h-3 mr-1 animate-spin" />
            <span>Syncing</span>
          </>
        ) : (
          <>
            <Wifi className="w-3 h-3 mr-1" />
            <span>Connected</span>
          </>
        )}
      </Badge>

      {/* Latest Block */}
      {health?.latestBlock && !hasError && (
        <Badge 
          variant="outline" 
          className="text-xs py-0.5 px-2 bg-card/50"
          style={{ borderColor: `${chainColor}30` }}
        >
          <Activity className="w-3 h-3 mr-1" style={{ color: chainColor }} />
          <span className="text-muted-foreground">Block</span>
          <span className="ml-1 font-mono" style={{ color: chainColor }}>
            {health.latestBlock.toLocaleString()}
          </span>
        </Badge>
      )}

      {/* Block Time */}
      {health?.blockTime && !hasError && (
        <Badge 
          variant="outline" 
          className="text-xs py-0.5 px-2 bg-card/50"
          style={{ borderColor: `${chainColor}30` }}
        >
          <Clock className="w-3 h-3 mr-1" style={{ color: chainColor }} />
          <span className="text-muted-foreground">~{health.blockTime}</span>
        </Badge>
      )}

      {/* Live indicator pulse */}
      {!hasError && !isSyncing && (
        <div className="flex items-center gap-1.5">
          <motion.div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: chainColor }}
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [1, 0.7, 1]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <span className="text-xs text-muted-foreground">Live</span>
        </div>
      )}
    </motion.div>
  );
}

// Chain icon component that renders either logo or fallback icon
function ChainIcon({ 
  chainId, 
  isActive, 
  isOffline, 
  color 
}: { 
  chainId: ChainType; 
  isActive: boolean; 
  isOffline: boolean;
  color: string;
}) {
  const logo = chainLogos[chainId];
  
  if (logo) {
    return (
      <div 
        className={cn(
          "flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-300 p-1.5",
          isOffline 
            ? "bg-muted opacity-50"
            : isActive 
              ? "bg-white/90 shadow-md" 
              : "bg-white/70 group-hover:bg-white/90"
        )}
      >
        <img 
          src={logo} 
          alt={`${chainId} logo`}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }
  
  // Fallback for Genesis One (no logo)
  return (
    <div 
      className={cn(
        "flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-300",
        isOffline 
          ? "bg-muted text-muted-foreground"
          : isActive 
            ? "text-white" 
            : "text-muted-foreground group-hover:text-foreground"
      )}
      style={!isOffline ? { 
        backgroundColor: isActive ? color : `${color}20`,
        color: isActive ? 'white' : color
      } : undefined}
    >
      <Zap className="w-5 h-5" />
    </div>
  );
}

export function ChainSelector({ 
  selectedChain, 
  onChainChange, 
  isLoading,
  networkHealth,
  error 
}: ChainSelectorProps) {
  const chains = Object.values(CHAIN_CONFIGS);

  return (
    <TooltipProvider>
      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {chains.map((chain) => {
            const isActive = selectedChain === chain.id;
            const isOffline = OFFLINE_CHAINS.has(chain.id);
            
            const button = (
              <motion.button
                key={chain.id}
                onClick={() => !isLoading && !isOffline && onChainChange(chain.id)}
                disabled={isLoading || isOffline}
                className={cn(
                  "relative flex items-center gap-2 px-4 py-3 rounded-xl border-2 transition-all duration-300",
                  "min-w-[140px] group",
                  isActive
                    ? "border-transparent shadow-lg"
                    : "border-border/50 bg-card/50 hover:border-primary/30 hover:bg-card/80",
                  (isLoading || isOffline) && "opacity-60 cursor-not-allowed"
                )}
                style={{
                  background: isActive 
                    ? `linear-gradient(135deg, ${chain.color}15, ${chain.color}05)` 
                    : isOffline
                    ? 'linear-gradient(135deg, hsl(var(--muted) / 0.3), hsl(var(--muted) / 0.1))'
                    : undefined,
                  borderColor: isActive ? chain.color : isOffline ? 'hsl(var(--destructive) / 0.3)' : undefined,
                  boxShadow: isActive ? `0 4px 20px ${chain.color}30` : undefined
                }}
                whileHover={{ scale: (isLoading || isOffline) ? 1 : 1.02 }}
                whileTap={{ scale: (isLoading || isOffline) ? 1 : 0.98 }}
              >
                {/* Active glow effect */}
                {isActive && !isOffline && (
                  <motion.div
                    className="absolute inset-0 rounded-xl opacity-20"
                    style={{ background: `radial-gradient(circle at center, ${chain.color}, transparent 70%)` }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.2 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
                
                {/* Chain logo */}
                <ChainIcon 
                  chainId={chain.id}
                  isActive={isActive}
                  isOffline={isOffline}
                  color={chain.color}
                />
                
                {/* Chain info */}
                <div className="flex flex-col items-start text-left">
                  <span className={cn(
                    "font-semibold text-sm transition-colors duration-300",
                    isOffline
                      ? "text-muted-foreground"
                      : isActive 
                        ? "text-foreground" 
                        : "text-muted-foreground group-hover:text-foreground"
                  )}>
                    {chain.name}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    {isOffline ? (
                      <>
                        <WifiOff className="w-3 h-3 text-destructive" />
                        <span className="text-destructive">Offline</span>
                      </>
                    ) : (
                      <>
                        {chainDescriptions[chain.id]} • {chain.symbol}
                      </>
                    )}
                  </span>
                </div>
                
                {/* Active indicator */}
                {isActive && !isOffline && (
                  <motion.div
                    className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full text-white shadow-lg"
                    style={{ backgroundColor: chain.color }}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  >
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </motion.div>
                )}

                {/* Offline indicator */}
                {isOffline && (
                  <motion.div
                    className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-destructive text-destructive-foreground shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  >
                    <AlertTriangle className="w-3 h-3" strokeWidth={2.5} />
                  </motion.div>
                )}

                {/* Pulse animation for active chain */}
                {isActive && !isOffline && (
                  <motion.div
                    className="absolute inset-0 rounded-xl border-2"
                    style={{ borderColor: chain.color }}
                    initial={{ opacity: 0.5, scale: 1 }}
                    animate={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
              </motion.button>
            );

            // Wrap offline chains in tooltip
            if (isOffline) {
              return (
                <Tooltip key={chain.id}>
                  <TooltipTrigger asChild>
                    {button}
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="max-w-[200px]">
                    <p className="text-sm">{chain.name} testnet is currently offline. Try another chain.</p>
                  </TooltipContent>
                </Tooltip>
              );
            }

            return button;
          })}
        </div>

        {/* Network Health Indicators */}
        <NetworkHealthIndicator 
          health={networkHealth}
          isActive={true}
          chainColor={CHAIN_CONFIGS[selectedChain].color}
          error={error}
        />
      </div>
    </TooltipProvider>
  );
}
