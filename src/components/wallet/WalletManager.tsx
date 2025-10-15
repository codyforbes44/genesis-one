import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Send, Download, RefreshCw } from "lucide-react";
import { toast } from "sonner";

interface WalletManagerProps {
  userId: string;
}

export const WalletManager = ({ userId }: WalletManagerProps) => {
  const [sendAddress, setSendAddress] = useState("");
  const [sendAmount, setSendAmount] = useState("");

  const handleSend = () => {
    if (!sendAddress || !sendAmount) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.info("Send functionality requires wallet connection");
  };

  const handleRentRecovery = () => {
    toast.info("Scanning for recoverable SOL rent...");
  };

  return (
    <div className="space-y-6">
      {/* Balance Card */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <div className="text-center mb-6">
          <p className="text-sm text-muted-foreground mb-2">Total Balance</p>
          <p className="text-4xl font-bold">$0.00</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">SOL</p>
            <p className="font-semibold">0.00</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">ETH</p>
            <p className="font-semibold">0.00</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">USDC</p>
            <p className="font-semibold">0.00</p>
          </div>
        </div>
      </Card>

      {/* Actions */}
      <Tabs defaultValue="send" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="send">Send</TabsTrigger>
          <TabsTrigger value="receive">Receive</TabsTrigger>
        </TabsList>

        <TabsContent value="send">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="recipient">Recipient Address</Label>
                <Input
                  id="recipient"
                  placeholder="0x... or wallet.sol"
                  value={sendAddress}
                  onChange={(e) => setSendAddress(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.0"
                  value={sendAmount}
                  onChange={(e) => setSendAmount(e.target.value)}
                />
              </div>

              <Button className="w-full" onClick={handleSend}>
                <Send className="w-4 h-4 mr-2" />
                Send Tokens
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="receive">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="text-center space-y-4">
              <div className="w-48 h-48 mx-auto bg-muted rounded-lg flex items-center justify-center">
                <p className="text-sm text-muted-foreground">QR Code</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Your Wallet Address</p>
                <div className="flex gap-2">
                  <Input value="Connect wallet to view address" disabled />
                  <Button variant="outline" size="icon">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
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
          <Button onClick={handleRentRecovery}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Scan & Recover
          </Button>
        </div>
      </Card>
    </div>
  );
};
