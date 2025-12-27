import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Loader2 } from "lucide-react";
import { ChainType } from "@/hooks/useBlockchainData";

interface ExplorerSearchBarProps {
  selectedChain: ChainType;
  blocks: { height: number }[];
  transactions: { hash: string }[];
  onSearch: (query: string) => Promise<void>;
}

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

  return (
    <Card className="max-w-4xl mx-auto p-6 mb-12 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder={selectedChain === 'ethereum' 
              ? "Search by block #, tx hash (0x...), or address (0x...)" 
              : "Search by block #, tx hash, or SS58 address (5...)"}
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
          onClick={() => setSearchQuery(String(blocks[0]?.height || (selectedChain === 'ethereum' ? 21500000 : 125847)))}
          className="text-primary hover:underline"
        >
          Block #{blocks[0]?.height || (selectedChain === 'ethereum' ? 21500000 : 125847)}
        </button>
        <span>•</span>
        <button 
          onClick={() => { 
            const sampleTx = transactions[0]?.hash || (selectedChain === 'ethereum' 
              ? "0x88df016429689c079f3b2f6ad39fa052532c56795b733da78a91ebe6a713944b"
              : "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef");
            setSearchQuery(sampleTx);
          }}
          className="text-primary hover:underline"
        >
          Sample Transaction
        </button>
        <span>•</span>
        <button 
          onClick={() => { 
            setSearchQuery(selectedChain === 'ethereum' 
              ? "0x742d35Cc6634C0532925a3b844Bc9e7595f8fE04" 
              : "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"); 
          }}
          className="text-primary hover:underline"
        >
          Sample Address
        </button>
      </div>
    </Card>
  );
};