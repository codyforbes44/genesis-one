import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Send, Download, RefreshCw, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface WalletManagerProps {
  userId: string;
}

export const WalletManager = ({ userId }: WalletManagerProps) => {
  const [sendAddress, setSendAddress] = useState("");
  const [sendAmount, setSendAmount] = useState("");
  const [sending, setSending] = useState(false);
  const [scanning, setScanning] = useState(false);

  const handleSend = async () => {
    if (!sendAddress || !sendAmount) {
      toast.error("Please fill in all fields");
      return;
    }
    setSending(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.info("Send functionality requires wallet connection");
    } finally {
      setSending(false);
    }
  };

  const handleRentRecovery = async () => {
    setScanning(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.info("Scanning for recoverable SOL rent...");
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="space-y-6" role="region" aria-label="Wallet management">
      {/* Balance Card */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <div className="text-center mb-6">
          <p className="text-sm text-muted-foreground mb-2">Total Balance</p>
          <p className="text-4xl font-bold" aria-label="Total balance: $0.00">$0.00</p>
        </div>

        <dl className="grid grid-cols-3 gap-4" aria-label="Token balances">
          <div className="text-center">
            <dt className="text-sm text-muted-foreground mb-1">SOL</dt>
            <dd className="font-semibold">0.00</dd>
          </div>
          <div className="text-center">
            <dt className="text-sm text-muted-foreground mb-1">ETH</dt>
            <dd className="font-semibold">0.00</dd>
          </div>
          <div className="text-center">
            <dt className="text-sm text-muted-foreground mb-1">USDC</dt>
            <dd className="font-semibold">0.00</dd>
          </div>
        </dl>
      </Card>

      {/* Actions */}
      <Tabs defaultValue="send" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="send">Send</TabsTrigger>
          <TabsTrigger value="receive">Receive</TabsTrigger>
        </TabsList>

        <TabsContent value="send" role="tabpanel" aria-label="Send tokens">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <form 
              className="space-y-4"
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              aria-label="Send tokens form"
            >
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
                <Label htmlFor="send-amount">Amount</Label>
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
                <p id="amount-help" className="sr-only">Enter the amount of tokens to send</p>
              </div>

              <Button 
                type="submit"
                className="w-full" 
                disabled={sending}
                aria-busy={sending}
              >
                {sending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                    Send Tokens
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
                className="w-48 h-48 mx-auto bg-muted rounded-lg flex items-center justify-center"
                aria-label="QR code placeholder"
              >
                <p className="text-sm text-muted-foreground">QR Code</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="wallet-address">Your Wallet Address</Label>
                <div className="flex gap-2">
                  <Input 
                    id="wallet-address"
                    value="Connect wallet to view address" 
                    disabled 
                    aria-describedby="wallet-address-help"
                  />
                  <Button 
                    variant="outline" 
                    size="icon"
                    aria-label="Copy wallet address"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </div>
                <p id="wallet-address-help" className="sr-only">
                  Connect your wallet to view and copy your address
                </p>
              </div>
            </div>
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
            disabled={scanning}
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
