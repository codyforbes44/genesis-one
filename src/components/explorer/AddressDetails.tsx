import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Wallet, Copy, Activity, ArrowUpRight, ArrowDownRight, 
  ChevronRight, Loader2 
} from "lucide-react";
import { AddressInfo, ChainType, ChainConfig } from "@/hooks/useBlockchainData";
import { useToast } from "@/hooks/use-toast";

interface AddressDetailsProps {
  addressInfo: AddressInfo;
  selectedChain: ChainType;
  chainConfig: ChainConfig;
  onClear: () => void;
  onLoadMore: () => Promise<AddressInfo | null>;
}

export const AddressDetails = ({ 
  addressInfo, 
  selectedChain, 
  chainConfig, 
  onClear, 
  onLoadMore 
}: AddressDetailsProps) => {
  const { toast } = useToast();
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [currentAddressInfo, setCurrentAddressInfo] = useState(addressInfo);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied!", description: "Copied to clipboard." });
  };

  const truncateHash = (hash: string, chars = 8) => {
    return `${hash.slice(0, chars)}...${hash.slice(-chars)}`;
  };

  const formatTime = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return date.toLocaleDateString();
  };

  const formatAmount = (amount: number) => {
    if (selectedChain === 'ethereum') {
      return amount < 0.0001 ? '<0.0001' : amount.toFixed(4);
    }
    return amount.toFixed(4);
  };

  const handleLoadMore = async () => {
    if (isLoadingMore) return;
    
    setIsLoadingMore(true);
    try {
      const updatedInfo = await onLoadMore();
      if (updatedInfo) {
        setCurrentAddressInfo(updatedInfo);
      } else {
        toast({
          title: "No more transactions",
          description: "All available transactions have been loaded.",
        });
      }
    } catch {
      toast({
        title: "Failed to load more",
        description: "Could not load additional transactions.",
        variant: "destructive"
      });
    } finally {
      setIsLoadingMore(false);
    }
  };

  return (
    <Card className="max-w-4xl mx-auto p-8 mb-12 bg-card/80 backdrop-blur-xl border-2 border-primary/30">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Wallet className="w-6 h-6 text-primary" />
          Address Details
        </h2>
        <Button variant="ghost" size="sm" onClick={onClear}>
          Clear
        </Button>
      </div>
      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-background/50 border border-primary/20">
          <p className="text-xs text-muted-foreground mb-1">Address</p>
          <div className="flex items-center gap-2">
            <code className="text-sm break-all">{currentAddressInfo.address}</code>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 flex-shrink-0" onClick={() => copyToClipboard(currentAddressInfo.address)}>
              <Copy className="w-3 h-3" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/30 text-center">
            <p className="text-xs text-muted-foreground mb-1">Balance</p>
            <p className="text-xl font-bold text-secondary">{formatAmount(currentAddressInfo.balance)}</p>
            <p className="text-xs text-muted-foreground">{chainConfig.symbol}</p>
          </div>
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 text-center">
            <p className="text-xs text-muted-foreground mb-1">Transactions</p>
            <p className="text-xl font-bold text-primary">{currentAddressInfo.txCount}</p>
            <p className="text-xs text-muted-foreground">Total</p>
          </div>
          <div className="p-4 rounded-lg bg-accent/10 border border-accent/30 text-center">
            <p className="text-xs text-muted-foreground mb-1">First Seen</p>
            <p className="text-sm font-bold text-accent">{formatTime(currentAddressInfo.firstSeen)}</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/10 border border-muted/30 text-center">
            <p className="text-xs text-muted-foreground mb-1">Last Active</p>
            <p className="text-sm font-bold text-foreground">{formatTime(currentAddressInfo.lastSeen)}</p>
          </div>
        </div>
        
        {/* Transaction History */}
        {currentAddressInfo.recentTransactions && currentAddressInfo.recentTransactions.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Recent Transactions
            </h3>
            <div className="space-y-2">
              {currentAddressInfo.recentTransactions.map((tx, i) => (
                <div 
                  key={tx.hash + i}
                  className="p-4 rounded-lg bg-background/50 border border-primary/10 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {tx.type === 'sent' ? (
                        <ArrowUpRight className="w-4 h-4 text-destructive" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 text-primary" />
                      )}
                      <Badge 
                        variant="outline" 
                        className={tx.type === 'sent' 
                          ? 'bg-destructive/10 text-destructive border-destructive/30' 
                          : 'bg-primary/10 text-primary border-primary/30'
                        }
                      >
                        {tx.type === 'sent' ? 'Sent' : 'Received'}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{formatTime(tx.timestamp)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`font-bold ${tx.type === 'sent' ? 'text-destructive' : 'text-primary'}`}>
                        {tx.type === 'sent' ? '-' : '+'}{formatAmount(tx.amount)} {chainConfig.symbol}
                      </span>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-6 w-6 p-0"
                        onClick={() => copyToClipboard(tx.hash)}
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-4">
                      <span className="text-muted-foreground">
                        Hash: <code className="text-foreground">{truncateHash(tx.hash, 10)}</code>
                      </span>
                      <span className="text-muted-foreground">
                        Block: <span className="text-foreground">#{tx.blockHeight.toLocaleString()}</span>
                      </span>
                    </div>
                    <span className="text-muted-foreground">
                      Fee: {tx.fee.toFixed(6)} {chainConfig.symbol}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground">
                    {tx.type === 'sent' ? (
                      <span>To: <code className="text-foreground">{truncateHash(tx.to, 10)}</code></span>
                    ) : (
                      <span>From: <code className="text-foreground">{truncateHash(tx.from, 10)}</code></span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Load More Button */}
            {currentAddressInfo.hasMore && (
              <div className="mt-4 text-center">
                <Button
                  variant="outline"
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="border-primary/30 hover:bg-primary/10"
                >
                  {isLoadingMore ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    <>
                      <ChevronRight className="w-4 h-4 mr-2" />
                      Load More Transactions
                    </>
                  )}
                </Button>
              </div>
            )}
            
            {!currentAddressInfo.hasMore && currentAddressInfo.recentTransactions.length > 0 && (
              <p className="mt-4 text-center text-sm text-muted-foreground">
                All transactions loaded ({currentAddressInfo.recentTransactions.length} total)
              </p>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};