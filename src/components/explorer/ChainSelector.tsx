import { motion } from "framer-motion";
import { ChainType, CHAIN_CONFIGS } from "@/hooks/useBlockchainData";
import { Check, Zap, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChainSelectorProps {
  selectedChain: ChainType;
  onChainChange: (chain: ChainType) => void;
  isLoading?: boolean;
}

const chainIcons: Record<ChainType, React.ReactNode> = {
  ethereum: <Globe className="w-5 h-5" />,
  genesis: <Zap className="w-5 h-5" />
};

const chainDescriptions: Record<ChainType, string> = {
  ethereum: "Mainnet",
  genesis: "Testnet"
};

export function ChainSelector({ selectedChain, onChainChange, isLoading }: ChainSelectorProps) {
  const chains = Object.values(CHAIN_CONFIGS);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
      {chains.map((chain) => {
        const isActive = selectedChain === chain.id;
        
        return (
          <motion.button
            key={chain.id}
            onClick={() => !isLoading && onChainChange(chain.id)}
            disabled={isLoading}
            className={cn(
              "relative flex items-center gap-3 px-6 py-4 rounded-xl border-2 transition-all duration-300",
              "min-w-[200px] group",
              isActive
                ? "border-transparent shadow-lg"
                : "border-border/50 bg-card/50 hover:border-primary/30 hover:bg-card/80",
              isLoading && "opacity-50 cursor-not-allowed"
            )}
            style={{
              background: isActive 
                ? `linear-gradient(135deg, ${chain.color}15, ${chain.color}05)` 
                : undefined,
              borderColor: isActive ? chain.color : undefined,
              boxShadow: isActive ? `0 4px 20px ${chain.color}30` : undefined
            }}
            whileHover={{ scale: isLoading ? 1 : 1.02 }}
            whileTap={{ scale: isLoading ? 1 : 0.98 }}
          >
            {/* Active glow effect */}
            {isActive && (
              <motion.div
                className="absolute inset-0 rounded-xl opacity-20"
                style={{ background: `radial-gradient(circle at center, ${chain.color}, transparent 70%)` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.2 }}
                transition={{ duration: 0.3 }}
              />
            )}
            
            {/* Chain icon with color */}
            <div 
              className={cn(
                "flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300",
                isActive ? "text-white" : "text-muted-foreground group-hover:text-foreground"
              )}
              style={{ 
                backgroundColor: isActive ? chain.color : `${chain.color}20`,
                color: isActive ? 'white' : chain.color
              }}
            >
              {chainIcons[chain.id]}
            </div>
            
            {/* Chain info */}
            <div className="flex flex-col items-start text-left">
              <span className={cn(
                "font-semibold transition-colors duration-300",
                isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
              )}>
                {chain.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {chainDescriptions[chain.id]} • {chain.symbol}
              </span>
            </div>
            
            {/* Active indicator */}
            {isActive && (
              <motion.div
                className="absolute -top-1 -right-1 flex items-center justify-center w-6 h-6 rounded-full text-white shadow-lg"
                style={{ backgroundColor: chain.color }}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
              >
                <Check className="w-3.5 h-3.5" strokeWidth={3} />
              </motion.div>
            )}

            {/* Pulse animation for active chain */}
            {isActive && (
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
      })}
    </div>
  );
}
