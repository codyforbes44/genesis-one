import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  Droplets, Clock, CheckCircle2, AlertTriangle, 
  Wallet, Copy, ExternalLink, Loader2, Info,
  Timer, Coins, Activity
} from "lucide-react";

const Faucet = () => {
  const [walletAddress, setWalletAddress] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [lastRequest, setLastRequest] = useState<Date | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);
  const { toast } = useToast();

  // Cooldown period in milliseconds (24 hours)
  const COOLDOWN_MS = 24 * 60 * 60 * 1000;
  const TOKENS_PER_REQUEST = 100;

  const isValidAddress = (address: string) => {
    // Basic validation - starts with valid prefix and is correct length
    return address.length >= 42 && address.length <= 48;
  };

  const canRequest = () => {
    if (!lastRequest) return true;
    return Date.now() - lastRequest.getTime() > COOLDOWN_MS;
  };

  const getTimeRemaining = () => {
    if (!lastRequest) return null;
    const remaining = COOLDOWN_MS - (Date.now() - lastRequest.getTime());
    if (remaining <= 0) return null;
    
    const hours = Math.floor(remaining / (60 * 60 * 1000));
    const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
    return `${hours}h ${minutes}m`;
  };

  const handleRequestTokens = async () => {
    if (!walletAddress.trim()) {
      toast({
        title: "Wallet Address Required",
        description: "Please enter your Genesis One testnet wallet address.",
        variant: "destructive"
      });
      return;
    }

    if (!isValidAddress(walletAddress)) {
      toast({
        title: "Invalid Address",
        description: "Please enter a valid Genesis One wallet address.",
        variant: "destructive"
      });
      return;
    }

    if (!canRequest()) {
      toast({
        title: "Cooldown Active",
        description: `You can request more tokens in ${getTimeRemaining()}.`,
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    setTxHash(null);

    try {
      // Simulate faucet request (replace with actual API call when backend is ready)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate mock transaction hash
      const mockTxHash = `0x${Array.from({ length: 64 }, () => 
        Math.floor(Math.random() * 16).toString(16)
      ).join('')}`;
      
      setTxHash(mockTxHash);
      setLastRequest(new Date());
      
      toast({
        title: "Tokens Sent!",
        description: `${TOKENS_PER_REQUEST} GEN1 testnet tokens have been sent to your wallet.`,
      });
    } catch (error) {
      toast({
        title: "Request Failed",
        description: "Unable to send tokens. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Transaction hash copied to clipboard.",
    });
  };

  const faucetInfo = [
    {
      icon: Coins,
      label: "Amount",
      value: `${TOKENS_PER_REQUEST} GEN1`,
      description: "Per request"
    },
    {
      icon: Timer,
      label: "Cooldown",
      value: "24 Hours",
      description: "Between requests"
    },
    {
      icon: Activity,
      label: "Network",
      value: "Testnet",
      description: "Not real tokens"
    }
  ];

  return (
    <MainLayout showParticles>
      <div className="pt-16 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <Badge className="mb-6 px-6 py-2 bg-primary/10 text-primary border-primary/30">
              <Droplets className="w-4 h-4 mr-2" />
              TESTNET FAUCET
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Get Test Tokens
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Request free GEN1 testnet tokens to experiment with the Genesis One network
            </p>
          </div>

          {/* Faucet Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
            {faucetInfo.map((info, i) => (
              <Card key={i} className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <info.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-sm text-muted-foreground">{info.label}</div>
                <div className="text-2xl font-bold text-foreground">{info.value}</div>
                <div className="text-xs text-muted-foreground">{info.description}</div>
              </Card>
            ))}
          </div>

          {/* Main Faucet Card */}
          <Card className="max-w-2xl mx-auto p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
            <div className="space-y-6">
              {/* Wallet Input */}
              <div className="space-y-2">
                <Label htmlFor="wallet" className="flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-primary" />
                  Wallet Address
                </Label>
                <Input
                  id="wallet"
                  placeholder="Enter your Genesis One testnet wallet address"
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  className="bg-background/50 border-primary/30 focus:border-primary"
                  disabled={isLoading}
                />
                <p className="text-xs text-muted-foreground">
                  Make sure you're using a testnet wallet address, not mainnet
                </p>
              </div>

              {/* Cooldown Warning */}
              {lastRequest && !canRequest() && (
                <div className="flex items-center gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/30">
                  <Clock className="w-5 h-5 text-destructive flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-destructive">Cooldown Active</p>
                    <p className="text-xs text-muted-foreground">
                      You can request more tokens in {getTimeRemaining()}
                    </p>
                  </div>
                </div>
              )}

              {/* Request Button */}
              <Button
                onClick={handleRequestTokens}
                disabled={isLoading || !canRequest()}
                className="w-full bg-primary hover:bg-primary/90 py-6 text-lg font-bold"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Sending Tokens...
                  </>
                ) : (
                  <>
                    <Droplets className="w-5 h-5 mr-2" />
                    Request {TOKENS_PER_REQUEST} GEN1
                  </>
                )}
              </Button>

              {/* Success Transaction */}
              {txHash && (
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/30">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="font-medium text-foreground">Transaction Submitted</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 text-xs text-muted-foreground bg-background/50 p-2 rounded overflow-x-auto">
                      {txHash}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(txHash)}
                      className="flex-shrink-0"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-shrink-0"
                      onClick={() => window.open(`#`, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Important Notice */}
          <Card className="max-w-2xl mx-auto mt-8 p-6 bg-secondary/10 border-2 border-secondary/30">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-foreground mb-2">Important Notice</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    These are <strong>testnet tokens</strong> with no real value
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    Use them to test transactions, smart contracts, and dApps
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    The testnet may be reset periodically, clearing all balances
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    Do not send real assets to testnet addresses
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Quick Links */}
          <div className="max-w-2xl mx-auto mt-8 text-center">
            <p className="text-muted-foreground mb-4">Need help getting started?</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button variant="outline" className="border-primary/30 hover:border-primary" onClick={() => window.location.href = '/documentation'}>
                <Info className="w-4 h-4 mr-2" />
                Documentation
              </Button>
              <Button variant="outline" className="border-primary/30 hover:border-primary" onClick={() => window.location.href = '/network'}>
                <Activity className="w-4 h-4 mr-2" />
                Network Status
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Faucet;
