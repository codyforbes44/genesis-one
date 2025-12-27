import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Boxes, Copy } from "lucide-react";
import { Block, ChainType, ChainConfig } from "@/hooks/useBlockchainData";
import { useToast } from "@/hooks/use-toast";

interface BlockDetailsProps {
  block: Block;
  selectedChain: ChainType;
  chainConfig: ChainConfig;
  onClear: () => void;
}

export const BlockDetails = ({ block, selectedChain, chainConfig, onClear }: BlockDetailsProps) => {
  const { toast } = useToast();

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied!", description: "Copied to clipboard." });
  };

  const truncateHash = (hash: string, chars = 8) => {
    return `${hash.slice(0, chars)}...${hash.slice(-chars)}`;
  };

  return (
    <Card className="max-w-4xl mx-auto p-8 mb-12 bg-card/80 backdrop-blur-xl border-2 border-secondary/30">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Boxes className="w-6 h-6 text-secondary" />
          Block #{block.height.toLocaleString()}
        </h2>
        <Button variant="ghost" size="sm" onClick={onClear}>
          Clear
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Hash</span>
            <div className="flex items-center gap-2">
              <code className="text-sm">{truncateHash(block.hash, 12)}</code>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => copyToClipboard(block.hash)}>
                <Copy className="w-3 h-3" />
              </Button>
            </div>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Timestamp</span>
            <span>{block.timestamp.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Transactions</span>
            <span>{block.txCount}</span>
          </div>
          {selectedChain === 'ethereum' && block.gasUsed && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Gas Used</span>
              <span>{block.gasUsed.toLocaleString()}</span>
            </div>
          )}
        </div>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">{selectedChain === 'ethereum' ? 'Fee Recipient' : 'Miner'}</span>
            <code className="text-sm">{truncateHash(block.miner, 8)}</code>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Size</span>
            <span>{(block.size / 1000).toFixed(2)} KB</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Reward</span>
            <span className="text-secondary font-bold">{block.reward} {chainConfig.symbol}</span>
          </div>
          {selectedChain === 'ethereum' && block.baseFeePerGas && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Base Fee</span>
              <span>{block.baseFeePerGas.toFixed(2)} Gwei</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};