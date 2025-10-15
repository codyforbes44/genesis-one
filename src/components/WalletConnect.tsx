import { Button } from "@/components/ui/button";
import { Wallet, LogOut, Shield } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";

export const WalletConnect = () => {
  const { address, isConnected, isConnecting, connectWallet, disconnectWallet } = useWallet();

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3 px-4 py-2 rounded-lg border border-primary/30 bg-primary/5 backdrop-blur-sm">
        <Shield className="w-5 h-5 text-primary" />
        <span className="text-sm font-mono text-primary">{formatAddress(address)}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={disconnectWallet}
          className="h-8 px-2 hover:bg-primary/10"
        >
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    );
  }

  return (
    <Button
      onClick={connectWallet}
      disabled={isConnecting}
      className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-[0_0_20px_rgba(0,255,229,0.3)]"
    >
      <Wallet className="w-4 h-4 mr-2" />
      {isConnecting ? 'Connecting...' : 'Connect Wallet'}
    </Button>
  );
};
