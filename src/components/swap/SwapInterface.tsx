import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowDownUp, Settings, Info, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface SwapInterfaceProps {
  userId: string;
}

export const SwapInterface = ({ userId }: SwapInterfaceProps) => {
  const [fromToken, setFromToken] = useState("SOL");
  const [toToken, setToToken] = useState("USDC");
  const [fromAmount, setFromAmount] = useState("");
  const [slippage, setSlippage] = useState("0.5");
  const [loading, setLoading] = useState(false);

  const handleSwap = async () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    
    setLoading(true);
    try {
      // Simulate swap delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.info("Swap functionality requires wallet connection and API integration");
    } finally {
      setLoading(false);
    }
  };

  const reverseTokens = () => {
    const temp = fromToken;
    setFromToken(toToken);
    setToToken(temp);
  };

  // Simulated rate calculation
  const rate = fromToken === "SOL" && toToken === "USDC" ? 145.23 : 
               fromToken === "ETH" && toToken === "USDC" ? 3456.78 : 1;
  const estimatedOutput = fromAmount ? (parseFloat(fromAmount) * rate).toFixed(2) : "0.00";

  return (
    <Card 
      className="p-6 bg-card/50 backdrop-blur-sm border-primary/20"
      role="form"
      aria-label="Token swap form"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Swap Tokens</h2>
        <Button 
          size="icon" 
          variant="ghost"
          aria-label="Swap settings"
        >
          <Settings className="w-5 h-5" aria-hidden="true" />
        </Button>
      </div>

      <div className="space-y-4">
        {/* From Token */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <Label htmlFor="from-amount">From</Label>
            <span className="text-muted-foreground">Balance: 0.00</span>
          </div>
          <div className="flex gap-2">
            <Input
              id="from-amount"
              type="number"
              placeholder="0.0"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
              className="flex-1"
              min="0"
              step="any"
              aria-describedby="from-token-desc"
            />
            <Select value={fromToken} onValueChange={setFromToken}>
              <SelectTrigger className="w-32" aria-label="Select token to swap from">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="SOL">SOL</SelectItem>
                <SelectItem value="ETH">ETH</SelectItem>
                <SelectItem value="USDC">USDC</SelectItem>
                <SelectItem value="USDT">USDT</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <p id="from-token-desc" className="sr-only">Enter the amount of {fromToken} you want to swap</p>
        </div>

        {/* Reverse Button */}
        <div className="flex justify-center">
          <Button
            size="icon"
            variant="ghost"
            className="rounded-full hover:bg-primary/10 transition-colors"
            onClick={reverseTokens}
            aria-label="Reverse token order"
          >
            <ArrowDownUp className="w-5 h-5" aria-hidden="true" />
          </Button>
        </div>

        {/* To Token */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <Label htmlFor="to-amount">To (estimated)</Label>
            <span className="text-muted-foreground">Balance: 0.00</span>
          </div>
          <div className="flex gap-2">
            <Input
              id="to-amount"
              type="text"
              placeholder="0.0"
              value={estimatedOutput}
              readOnly
              className="flex-1 bg-muted/50"
              aria-describedby="to-token-desc"
            />
            <Select value={toToken} onValueChange={setToToken}>
              <SelectTrigger className="w-32" aria-label="Select token to receive">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="SOL">SOL</SelectItem>
                <SelectItem value="ETH">ETH</SelectItem>
                <SelectItem value="USDC">USDC</SelectItem>
                <SelectItem value="USDT">USDT</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <p id="to-token-desc" className="sr-only">Estimated amount of {toToken} you will receive</p>
        </div>

        {/* Swap Details */}
        <Card className="p-4 bg-muted/30 border-muted">
          <dl className="space-y-2 text-sm" aria-label="Swap details">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Rate</dt>
              <dd className="font-medium">1 {fromToken} = {rate.toLocaleString()} {toToken}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground flex items-center gap-1">
                Slippage Tolerance
                <Info className="w-3 h-3" aria-hidden="true" />
              </dt>
              <dd className="font-medium">{slippage}%</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Network Fee</dt>
              <dd className="font-medium">~$0.25</dd>
            </div>
          </dl>
        </Card>

        {/* Swap Button */}
        <Button 
          className="w-full" 
          size="lg" 
          onClick={handleSwap}
          disabled={loading || !fromAmount}
          aria-busy={loading}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" aria-hidden="true" />
              <span>Processing...</span>
            </>
          ) : (
            <span>Swap {fromToken} for {toToken}</span>
          )}
        </Button>
      </div>
    </Card>
  );
};
