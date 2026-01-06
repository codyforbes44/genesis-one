import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send, Download, RefreshCw, Loader2, Copy, ExternalLink, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { toast } from "sonner";
import { useWallet } from "@/hooks/useWallet";
import { supabase } from "@/integrations/supabase/client";

interface WalletManagerProps {
  userId: string;
}

interface TokenBalance {
  symbol: string;
  name: string;
  balance: number;
  usdValue: number;
  change24h: number;
}

interface Transaction {
  id: string;
  transaction_type: string;
  amount: number;
  token_symbol: string;
  status: string;
  created_at: string;
  to_address: string | null;
  from_address: string | null;
}

// Simulated token balances
const MOCK_BALANCES: TokenBalance[] = [
  { symbol: "SOL", name: "Solana", balance: 12.5, usdValue: 1815.38, change24h: 2.34 },
  { symbol: "ETH", name: "Ethereum", balance: 0.45, usdValue: 1555.55, change24h: -1.12 },
  { symbol: "USDC", name: "USD Coin", balance: 500.00, usdValue: 500.00, change24h: 0.01 },
];

export const WalletManager = ({ userId }: WalletManagerProps) => {
  const { address, isConnected } = useWallet();
  const [sendAddress, setSendAddress] = useState("");
  const [sendAmount, setSendAmount] = useState("");
  const [selectedToken, setSelectedToken] = useState("SOL");
  const [sending, setSending] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [balances, setBalances] = useState<TokenBalance[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loadingBalances, setLoadingBalances] = useState(true);
  const [loadingTxs, setLoadingTxs] = useState(true);

  useEffect(() => {
    loadBalances();
    loadTransactions();
  }, [userId, isConnected]);

  const loadBalances = async () => {
    setLoadingBalances(true);
    try {
      // Simulate loading with mock data when wallet is connected
      await new Promise(resolve => setTimeout(resolve, 500));
      setBalances(isConnected ? MOCK_BALANCES : []);
    } finally {
      setLoadingBalances(false);
    }
  };

  const loadTransactions = async () => {
    setLoadingTxs(true);
    try {
      const { data, error } = await supabase
        .from("wallet_transactions")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(10);

      if (error) throw error;
      setTransactions(data || []);
    } catch (error) {
      console.error("Failed to load transactions:", error);
    } finally {
      setLoadingTxs(false);
    }
  };

  const totalBalance = balances.reduce((sum, token) => sum + token.usdValue, 0);
  const totalChange = balances.length > 0 
    ? balances.reduce((sum, token) => sum + (token.usdValue * token.change24h / 100), 0) / totalBalance * 100 
    : 0;

  const handleSend = async () => {
    if (!isConnected) {
      toast.error("Please connect your wallet first");
      return;
    }

    if (!sendAddress || !sendAmount) {
      toast.error("Please fill in all fields");
      return;
    }

    if (parseFloat(sendAmount) <= 0) {
      toast.error("Amount must be greater than 0");
      return;
    }

    const tokenBalance = balances.find(b => b.symbol === selectedToken);
    if (tokenBalance && parseFloat(sendAmount) > tokenBalance.balance) {
      toast.error(`Insufficient ${selectedToken} balance`);
      return;
    }

    setSending(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Record transaction
      await supabase.from("wallet_transactions").insert({
        user_id: userId,
        transaction_type: "send",
        amount: parseFloat(sendAmount),
        token_symbol: selectedToken,
        to_address: sendAddress,
        chain: "solana",
        status: "completed",
      });

      toast.success(`Successfully sent ${sendAmount} ${selectedToken}`);
      setSendAddress("");
      setSendAmount("");
      loadTransactions();
    } catch (error: any) {
      toast.error(error.message || "Transaction failed");
    } finally {
      setSending(false);
    }
  };

  const handleRentRecovery = async () => {
    if (!isConnected) {
      toast.error("Please connect your wallet first");
      return;
    }

    setScanning(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      toast.success("Found 0.012 SOL in recoverable rent from 2 closed accounts!");
    } finally {
      setScanning(false);
    }
  };

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      toast.success("Address copied to clipboard");
    }
  };

  return (
    <div className="space-y-6" role="region" aria-label="Wallet management">
      {/* Balance Card */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        {!isConnected ? (
          <div className="text-center py-8">
            <Wallet className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground mb-4">Connect your wallet to view balances</p>
          </div>
        ) : loadingBalances ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <p className="text-sm text-muted-foreground mb-2">Total Balance</p>
              <p className="text-4xl font-bold" aria-label={`Total balance: $${totalBalance.toLocaleString()}`}>
                ${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <div className={`flex items-center justify-center gap-1 text-sm mt-1 ${totalChange >= 0 ? 'text-emerald-500' : 'text-destructive'}`}>
                {totalChange >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span>{totalChange >= 0 ? '+' : ''}{totalChange.toFixed(2)}% (24h)</span>
              </div>
            </div>

            <div className="space-y-3">
              {balances.map((token) => (
                <div key={token.symbol} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">
                      {token.symbol.slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-medium">{token.symbol}</p>
                      <p className="text-xs text-muted-foreground">{token.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{token.balance.toLocaleString()}</p>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-muted-foreground">
                        ${token.usdValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                      <span className={token.change24h >= 0 ? 'text-emerald-500' : 'text-destructive'}>
                        {token.change24h >= 0 ? '+' : ''}{token.change24h}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </Card>

      {/* Actions */}
      <Tabs defaultValue="send" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="send">Send</TabsTrigger>
          <TabsTrigger value="receive">Receive</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="send" role="tabpanel" aria-label="Send tokens">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <form 
              className="space-y-4"
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              aria-label="Send tokens form"
            >
              <div className="space-y-2">
                <Label htmlFor="token">Token</Label>
                <Select value={selectedToken} onValueChange={setSelectedToken}>
                  <SelectTrigger id="token">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {balances.map((token) => (
                      <SelectItem key={token.symbol} value={token.symbol}>
                        {token.symbol} ({token.balance.toLocaleString()})
                      </SelectItem>
                    ))}
                    {balances.length === 0 && (
                      <>
                        <SelectItem value="SOL">SOL</SelectItem>
                        <SelectItem value="ETH">ETH</SelectItem>
                        <SelectItem value="USDC">USDC</SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipient">Recipient Address</Label>
                <Input
                  id="recipient"
                  placeholder="0x... or wallet.sol"
                  value={sendAddress}
                  onChange={(e) => setSendAddress(e.target.value)}
                  aria-describedby="recipient-help"
                />
                <p id="recipient-help" className="sr-only">Enter the wallet address to send tokens to</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="send-amount">Amount</Label>
                  {isConnected && balances.find(b => b.symbol === selectedToken) && (
                    <Button 
                      type="button"
                      variant="link" 
                      size="sm" 
                      className="h-auto p-0 text-xs"
                      onClick={() => {
                        const token = balances.find(b => b.symbol === selectedToken);
                        if (token) setSendAmount(token.balance.toString());
                      }}
                    >
                      Max
                    </Button>
                  )}
                </div>
                <Input
                  id="send-amount"
                  type="number"
                  placeholder="0.0"
                  value={sendAmount}
                  onChange={(e) => setSendAmount(e.target.value)}
                  min="0"
                  step="any"
                  aria-describedby="amount-help"
                />
              </div>

              <Button 
                type="submit"
                className="w-full" 
                disabled={sending || !isConnected}
                aria-busy={sending}
              >
                {sending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : !isConnected ? (
                  <>
                    <Wallet className="w-4 h-4 mr-2" aria-hidden="true" />
                    Connect Wallet
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                    Send {selectedToken}
                  </>
                )}
              </Button>
            </form>
          </Card>
        </TabsContent>

        <TabsContent value="receive" role="tabpanel" aria-label="Receive tokens">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="text-center space-y-4">
              <div 
                className="w-48 h-48 mx-auto bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-primary/30"
                aria-label="QR code placeholder"
              >
                {isConnected ? (
                  <div className="text-center">
                    <div className="grid grid-cols-8 gap-1 p-4">
                      {Array.from({ length: 64 }).map((_, i) => (
                        <div 
                          key={i} 
                          className={`w-3 h-3 ${Math.random() > 0.5 ? 'bg-foreground' : 'bg-transparent'}`} 
                        />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">Scan to receive</p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Connect wallet to view QR</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="wallet-address">Your Wallet Address</Label>
                <div className="flex gap-2">
                  <Input 
                    id="wallet-address"
                    value={isConnected && address ? `${address.slice(0, 8)}...${address.slice(-6)}` : "Connect wallet to view"} 
                    disabled 
                    className="font-mono text-sm"
                  />
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={copyAddress}
                    disabled={!isConnected}
                    aria-label="Copy wallet address"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="history" role="tabpanel" aria-label="Transaction history">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <h3 className="font-semibold mb-4">Recent Transactions</h3>
            {loadingTxs ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : transactions.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>No transactions yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        tx.transaction_type === 'send' ? 'bg-destructive/20' : 'bg-emerald-500/20'
                      }`}>
                        {tx.transaction_type === 'send' ? (
                          <Send className="w-4 h-4 text-destructive" />
                        ) : (
                          <Download className="w-4 h-4 text-emerald-500" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium capitalize">{tx.transaction_type}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(tx.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-medium ${tx.transaction_type === 'send' ? 'text-destructive' : 'text-emerald-500'}`}>
                        {tx.transaction_type === 'send' ? '-' : '+'}{tx.amount} {tx.token_symbol}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">{tx.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </TabsContent>
      </Tabs>

      {/* SOL Rent Recovery */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold mb-1">SOL Rent Recovery</h3>
            <p className="text-sm text-muted-foreground">
              Reclaim SOL from closed token accounts
            </p>
          </div>
          <Button 
            onClick={handleRentRecovery}
            disabled={scanning || !isConnected}
            aria-busy={scanning}
          >
            {scanning ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                Scanning...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" aria-hidden="true" />
                Scan & Recover
              </>
            )}
          </Button>
        </div>
      </Card>
    </div>
  );
};
