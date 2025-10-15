import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Loader2, TrendingUp, Users, Lock, DollarSign } from "lucide-react";
import { toast } from "sonner";

export const TokenAnalyzer = () => {
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [tokenData, setTokenData] = useState<any>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      // Simulate API call - replace with actual blockchain query
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setTokenData({
        name: "Example Token",
        symbol: "EXMP",
        address: searchQuery,
        price: 0.045,
        marketCap: 4500000,
        holders: 12847,
        liquidity: 850000,
        riskScore: 7.5,
      });
    } catch (error) {
      toast.error("Failed to analyze token");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <form onSubmit={handleSearch} className="flex gap-2">
          <Input
            placeholder="Enter token address or symbol..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" disabled={loading}>
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Search className="w-4 h-4 mr-2" />
                Analyze
              </>
            )}
          </Button>
        </form>
      </Card>

      {tokenData && (
        <>
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">{tokenData.symbol}</h2>
                <p className="text-muted-foreground">{tokenData.name}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">${tokenData.price}</p>
                <p className="text-sm text-green-500">+12.5%</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Market Cap</p>
                <p className="font-semibold">${(tokenData.marketCap / 1000000).toFixed(2)}M</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Holders</p>
                <p className="font-semibold">{tokenData.holders.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Liquidity</p>
                <p className="font-semibold">${(tokenData.liquidity / 1000).toFixed(0)}K</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Risk Score</p>
                <p className="font-semibold">{tokenData.riskScore}/10</p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold">Price Action</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">24h Change:</span>
                  <span className="text-green-500">+12.5%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">7d Change:</span>
                  <span className="text-green-500">+45.3%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ATH:</span>
                  <span>$0.087</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-semibold">Holder Distribution</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Top 10:</span>
                  <span>35.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Top 50:</span>
                  <span>67.8%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Whale Wallets:</span>
                  <span>8</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-semibold">Security</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Contract Verified:</span>
                  <span className="text-green-500">Yes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Liquidity Locked:</span>
                  <span className="text-green-500">Yes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Ownership:</span>
                  <span className="text-green-500">Renounced</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold">Trading Volume</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">24h Volume:</span>
                  <span>$247K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">7d Volume:</span>
                  <span>$1.8M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Trades (24h):</span>
                  <span>1,247</span>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <h3 className="font-semibold mb-4">AI Risk Assessment</h3>
            <p className="text-sm text-muted-foreground mb-4">
              This token shows moderate risk with good liquidity and holder distribution. Contract is verified and liquidity is locked. Consider the high concentration in top wallets before investing.
            </p>
            <div className="flex gap-2">
              <Button>Add to Watchlist</Button>
              <Button variant="outline">View Chart</Button>
            </div>
          </Card>
        </>
      )}
    </div>
  );
};
