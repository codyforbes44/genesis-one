import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Loader2 } from "lucide-react";
import { ChainType, CHAIN_CONFIGS } from "@/hooks/useBlockchainData";

interface ExplorerSearchBarProps {
  selectedChain: ChainType;
  blocks: { height: number }[];
  transactions: { hash: string }[];
  onSearch: (query: string) => Promise<void>;
}

const sampleAddresses: Record<ChainType, string> = {
  ethereum: "0x742d35Cc6634C0532925a3b844Bc9e7595f8fE04",
  polygon: "0x742d35Cc6634C0532925a3b844Bc9e7595f8fE04",
  arbitrum: "0x742d35Cc6634C0532925a3b844Bc9e7595f8fE04",
  base: "0x742d35Cc6634C0532925a3b844Bc9e7595f8fE04",
  solana: "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM",
  genesis: "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"
};

const getPlaceholderText = (chain: ChainType): string => {
  const config = CHAIN_CONFIGS[chain];
  if (config.isEvm) {
    return "Search by block #, tx hash (0x...), or address (0x...)";
  }
  if (chain === 'solana') {
    return "Search by slot #, tx signature, or address (Base58)";
  }
  return "Search by block #, tx hash, or SS58 address (5...)";
};

const getDefaultBlock = (chain: ChainType): number => {
  switch (chain) {
    case 'ethereum': return 21500000;
    case 'polygon': return 65000000;
    case 'arbitrum': return 280000000;
    case 'base': return 25000000;
    case 'solana': return 280000000;
    case 'genesis': return 125847;
    default: return 1000000;
  }
};

export const ExplorerSearchBar = ({
  selectedChain,
  blocks,
  transactions,
  onSearch,
}: ExplorerSearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    try {
      await onSearch(searchQuery.trim());
    } finally {
      setIsSearching(false);
    }
  };

  const isSolana = selectedChain === 'solana';
  const blockLabel = isSolana ? 'Slot' : 'Block';

  return (
    <Card className="max-w-4xl mx-auto p-6 mb-12 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder={getPlaceholderText(selectedChain)}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="pl-12 py-6 text-lg bg-background/50 border-primary/30"
          />
        </div>
        <Button 
          onClick={handleSearch} 
          disabled={isSearching}
          className="px-8 bg-primary hover:bg-primary/90"
        >
          {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : "Search"}
        </Button>
      </div>
      <div className="flex flex-wrap gap-2 mt-4 text-sm text-muted-foreground">
        <span>Try:</span>
        <button 
          onClick={() => setSearchQuery(String(blocks[0]?.height || getDefaultBlock(selectedChain)))}
          className="text-primary hover:underline"
        >
          {blockLabel} #{blocks[0]?.height || getDefaultBlock(selectedChain)}
        </button>
        <span>•</span>
        <button 
          onClick={() => { 
            const sampleTx = transactions[0]?.hash || (
              isSolana 
                ? "5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW"
                : "0x88df016429689c079f3b2f6ad39fa052532c56795b733da78a91ebe6a713944b"
            );
            setSearchQuery(sampleTx);
          }}
          className="text-primary hover:underline"
        >
          Sample {isSolana ? 'Signature' : 'Transaction'}
        </button>
        <span>•</span>
        <button 
          onClick={() => { 
            setSearchQuery(sampleAddresses[selectedChain]); 
          }}
          className="text-primary hover:underline"
        >
          Sample Address
        </button>
      </div>
    </Card>
  );
};
