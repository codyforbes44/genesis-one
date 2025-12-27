import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRightLeft, Copy } from "lucide-react";
import { Transaction, ChainType, ChainConfig } from "@/hooks/useBlockchainData";
import { useToast } from "@/hooks/use-toast";

interface TransactionDetailsProps {
  transaction: Transaction;
  selectedChain: ChainType;
  chainConfig: ChainConfig;
  onClear: () => void;
}

export const TransactionDetails = ({ transaction, selectedChain, chainConfig, onClear }: TransactionDetailsProps) => {
  const { toast } = useToast();

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied!", description: "Copied to clipboard." });
  };

  const truncateHash = (hash: string, chars = 8) => {
    return `${hash.slice(0, chars)}...${hash.slice(-chars)}`;
  };

  const formatAmount = (amount: number) => {
    if (selectedChain === 'ethereum') {
      return amount < 0.0001 ? '<0.0001' : amount.toFixed(4);
    }
    return amount.toFixed(4);
  };

  return (
    <Card className="max-w-4xl mx-auto p-8 mb-12 bg-card/80 backdrop-blur-xl border-2 border-accent/30">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <ArrowRightLeft className="w-6 h-6 text-accent" />
          Transaction Details
        </h2>
        <Button variant="ghost" size="sm" onClick={onClear}>
          Clear
        </Button>
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Hash</span>
          <div className="flex items-center gap-2">
            <code className="text-sm">{truncateHash(transaction.hash, 16)}</code>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => copyToClipboard(transaction.hash)}>
              <Copy className="w-3 h-3" />
            </Button>
          </div>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Status</span>
          <Badge className={transaction.status === 'confirmed' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}>
            {transaction.status}
          </Badge>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Block</span>
          <span>#{transaction.blockHeight.toLocaleString()}</span>
        </div>
        <div className="p-4 rounded-lg bg-background/50 border border-primary/20">
          <div className="flex items-center justify-between">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">From</p>
              <code className="text-xs">{truncateHash(transaction.from, 8)}</code>
            </div>
            <div className="flex flex-col items-center">
              <ArrowRightLeft className="w-5 h-5 text-primary mb-1" />
              <span className="text-lg font-bold text-secondary">{formatAmount(transaction.amount)} {chainConfig.symbol}</span>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">To</p>
              <code className="text-xs">{truncateHash(transaction.to, 8)}</code>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Fee</span>
          <span>{transaction.fee.toFixed(6)} {chainConfig.symbol}</span>
        </div>
        {selectedChain === 'ethereum' && transaction.gasPrice && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Gas Price</span>
            <span>{transaction.gasPrice.toFixed(2)} Gwei</span>
          </div>
        )}
      </div>
    </Card>
  );
};