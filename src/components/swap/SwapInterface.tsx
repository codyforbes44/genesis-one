import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowDownUp, Settings, Info, Loader2, History, Clock, CheckCircle, XCircle, Wallet } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useWallet } from "@/hooks/useWallet";

interface SwapInterfaceProps {
  userId: string;
}

interface SwapTransaction {
  id: string;
  token_in: string;
  token_out: string;
  amount_in: number;
  amount_out: number;
  status: string;
  executed_at: string;
}

// Simulated token prices
const TOKEN_PRICES: Record<string, number> = {
  SOL: 145.23,
  ETH: 3456.78,
  USDC: 1.00,
  USDT: 1.00,
};

export const SwapInterface = ({ userId }: SwapInterfaceProps) => {
  const { address, isConnected } = useWallet();
  const [fromToken, setFromToken] = useState("SOL");
  const [toToken, setToToken] = useState("USDC");
  const [fromAmount, setFromAmount] = useState("");
  const [slippage, setSlippage] = useState("0.5");
  const [customSlippage, setCustomSlippage] = useState("");
  const [loading, setLoading] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [transactions, setTransactions] = useState<SwapTransaction[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  // Load transaction history
  useEffect(() => {
    if (userId) {
      loadTransactionHistory();
    }
  }, [userId]);

  const loadTransactionHistory = async () => {
    setLoadingHistory(true);
    try {
      const { data, error } = await supabase
        .from("swap_transactions")
        .select("*")
        .eq("user_id", userId)
        .order("executed_at", { ascending: false })
        .limit(10);

      if (error) throw error;
      setTransactions(data || []);
    } catch (error) {
      console.error("Failed to load swap history:", error);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleSwap = async () => {
    if (!isConnected) {
      toast.error("Please connect your wallet first");
      return;
    }

    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    if (fromToken === toToken) {
      toast.error("Cannot swap the same token");
      return;
    }
    
    setLoading(true);
    try {
      // Simulate swap processing with realistic delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const amountOut = parseFloat(fromAmount) * rate;
      
      // Record the swap transaction
      const { error } = await supabase.from("swap_transactions").insert({
        user_id: userId,
        token_in: fromToken,
        token_out: toToken,
        amount_in: parseFloat(fromAmount),
        amount_out: amountOut,
        chain: "solana",
        status: "completed",
      });

      if (error) throw error;
      
      toast.success(`Successfully swapped ${fromAmount} ${fromToken} for ${amountOut.toFixed(2)} ${toToken}`);
      setFromAmount("");
      loadTransactionHistory();
    } catch (error: any) {
      toast.error(error.message || "Swap failed");
    } finally {
      setLoading(false);
    }
  };

  const reverseTokens = () => {
    const temp = fromToken;
    setFromToken(toToken);
    setToToken(temp);
  };

  // Calculate rate based on token prices
  const fromPrice = TOKEN_PRICES[fromToken] || 1;
  const toPrice = TOKEN_PRICES[toToken] || 1;
  const rate = fromPrice / toPrice;
  const estimatedOutput = fromAmount ? (parseFloat(fromAmount) * rate).toFixed(6) : "0.00";
  
  // Calculate price impact
  const priceImpact = fromAmount && parseFloat(fromAmount) > 1000 ? 0.15 : 0.02;

  const handleSlippageChange = (value: string) => {
    setSlippage(value);
    setCustomSlippage("");
  };

  const handleCustomSlippage = (value: string) => {
    setCustomSlippage(value);
    if (value && !isNaN(parseFloat(value))) {
      setSlippage(value);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      case "failed":
        return <XCircle className="w-4 h-4 text-destructive" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-500" />;
    }
  };

  return (
    <Tabs defaultValue="swap" className="w-full">
      <TabsList className="grid w-full grid-cols-2 mb-4">
        <TabsTrigger value="swap">Swap</TabsTrigger>
        <TabsTrigger value="history">
          <History className="w-4 h-4 mr-2" />
          History
        </TabsTrigger>
      </TabsList>

      <TabsContent value="swap">
        <Card 
          className="p-6 bg-card/50 backdrop-blur-sm border-primary/20"
          role="form"
          aria-label="Token swap form"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Swap Tokens</h2>
            <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
              <DialogTrigger asChild>
                <Button 
                  size="icon" 
                  variant="ghost"
                  aria-label="Swap settings"
                >
                  <Settings className="w-5 h-5" aria-hidden="true" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Swap Settings</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Slippage Tolerance</Label>
                    <div className="flex gap-2">
                      {["0.1", "0.5", "1.0"].map((value) => (
                        <Button
                          key={value}
                          variant={slippage === value && !customSlippage ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleSlippageChange(value)}
                        >
                          {value}%
                        </Button>
                      ))}
                      <div className="flex items-center gap-1">
                        <Input
                          placeholder="Custom"
                          value={customSlippage}
                          onChange={(e) => handleCustomSlippage(e.target.value)}
                          className="w-20"
                          type="number"
                          min="0.01"
                          max="50"
                          step="0.1"
                        />
                        <span className="text-sm text-muted-foreground">%</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Your transaction will revert if the price changes unfavorably by more than this percentage.
                    </p>
                  </div>
                  
                  {parseFloat(slippage) > 5 && (
                    <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <p className="text-sm text-yellow-400">
                        ⚠️ High slippage tolerance. Your transaction may be frontrun.
                      </p>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {!isConnected && (
            <div className="mb-4 p-3 bg-muted/50 rounded-lg border border-muted flex items-center gap-2">
              <Wallet className="w-4 h-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Connect your wallet to swap tokens</p>
            </div>
          )}

          <div className="space-y-4">
            {/* From Token */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <Label htmlFor="from-amount">From</Label>
                <span className="text-muted-foreground">
                  Balance: {isConnected ? "0.00" : "--"} {fromToken}
                </span>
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
              {fromAmount && (
                <p className="text-xs text-muted-foreground">
                  ≈ ${(parseFloat(fromAmount) * fromPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              )}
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
                <span className="text-muted-foreground">
                  Balance: {isConnected ? "0.00" : "--"} {toToken}
                </span>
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
              {estimatedOutput !== "0.00" && (
                <p className="text-xs text-muted-foreground">
                  ≈ ${(parseFloat(estimatedOutput) * toPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              )}
            </div>

            {/* Swap Details */}
            <Card className="p-4 bg-muted/30 border-muted">
              <dl className="space-y-2 text-sm" aria-label="Swap details">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Rate</dt>
                  <dd className="font-medium">1 {fromToken} = {rate.toFixed(4)} {toToken}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground flex items-center gap-1">
                    Price Impact
                    <Info className="w-3 h-3" aria-hidden="true" />
                  </dt>
                  <dd className={`font-medium ${priceImpact > 0.1 ? 'text-yellow-500' : 'text-emerald-500'}`}>
                    {(priceImpact * 100).toFixed(2)}%
                  </dd>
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
                {fromAmount && parseFloat(fromAmount) > 0 && (
                  <div className="flex justify-between pt-2 border-t border-muted">
                    <dt className="text-muted-foreground">Minimum Received</dt>
                    <dd className="font-medium">
                      {(parseFloat(estimatedOutput) * (1 - parseFloat(slippage) / 100)).toFixed(4)} {toToken}
                    </dd>
                  </div>
                )}
              </dl>
            </Card>

            {/* Swap Button */}
            <Button 
              className="w-full" 
              size="lg" 
              onClick={handleSwap}
              disabled={loading || !fromAmount || !isConnected}
              aria-busy={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" aria-hidden="true" />
                  <span>Processing Swap...</span>
                </>
              ) : !isConnected ? (
                <span>Connect Wallet to Swap</span>
              ) : (
                <span>Swap {fromToken} for {toToken}</span>
              )}
            </Button>
          </div>
        </Card>
      </TabsContent>

      <TabsContent value="history">
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <h2 className="text-xl font-bold mb-4">Transaction History</h2>
          
          {loadingHistory ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-8">
              <History className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No swap transactions yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {transactions.map((tx) => (
                <div 
                  key={tx.id}
                  className="p-4 rounded-lg border border-primary/10 bg-background/50 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    {getStatusIcon(tx.status)}
                    <div>
                      <p className="font-medium">
                        {tx.amount_in} {tx.token_in} → {tx.amount_out.toFixed(4)} {tx.token_out}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(tx.executed_at).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    tx.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400' :
                    tx.status === 'failed' ? 'bg-destructive/10 text-destructive' :
                    'bg-yellow-500/10 text-yellow-400'
                  }`}>
                    {tx.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </TabsContent>
    </Tabs>
  );
};
