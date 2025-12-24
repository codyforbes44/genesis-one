import { useState, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search, Loader2, TrendingUp, Users, Lock, DollarSign, AlertCircle, RefreshCw, Shield, Activity } from "lucide-react";
import { toast } from "sonner";
import { CardSkeleton } from "@/components/ui/loading-skeleton";

interface TokenData {
  name: string;
  symbol: string;
  address: string;
  price: number;
  priceChange: number;
  marketCap: number;
  holders: number;
  liquidity: number;
  riskScore: number;
}

export const TokenAnalyzer = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [tokenData, setTokenData] = useState<TokenData | null>(null);

  const handleSearch = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      toast.error("Please enter a token address or symbol");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // Simulate API call - replace with actual blockchain query
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setTokenData({
        name: "Example Token",
        symbol: "EXMP",
        address: searchQuery,
        price: 0.045,
        priceChange: 12.5,
        marketCap: 4500000,
        holders: 12847,
        liquidity: 850000,
        riskScore: 7.5,
      });
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to analyze token"));
      toast.error("Failed to analyze token");
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  const retry = useCallback(() => {
    if (searchQuery) {
      handleSearch({ preventDefault: () => {} } as React.FormEvent);
    }
  }, [searchQuery, handleSearch]);

  return (
    <div className="space-y-6" role="region" aria-label="Token analyzer">
      {/* Search Form */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <form onSubmit={handleSearch} className="flex gap-2" aria-label="Token search form">
          <div className="flex-1">
            <Label htmlFor="token-search" className="sr-only">Token address or symbol</Label>
            <Input
              id="token-search"
              placeholder="Enter token address or symbol..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-describedby="search-desc"
            />
            <p id="search-desc" className="sr-only">Search for a token by its contract address or symbol</p>
          </div>
          <Button 
            type="submit" 
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <>
                <Search className="w-4 h-4 mr-2" aria-hidden="true" />
                <span>Analyze</span>
              </>
            )}
          </Button>
        </form>
      </Card>

      {/* Loading State */}
      {loading && (
        <div className="space-y-6" role="status" aria-label="Loading token data">
          <CardSkeleton className="h-48" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CardSkeleton className="h-40" />
            <CardSkeleton className="h-40" />
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <Card className="p-8 bg-destructive/10 border-destructive/30">
          <div className="flex flex-col items-center text-center gap-4">
            <AlertCircle className="w-12 h-12 text-destructive" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-lg mb-1">Analysis Failed</h3>
              <p className="text-sm text-muted-foreground mb-4">{error.message}</p>
            </div>
            <Button onClick={retry} variant="outline" className="gap-2">
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              Try Again
            </Button>
          </div>
        </Card>
      )}

      {/* Token Data */}
      {tokenData && !loading && !error && (
        <>
          {/* Token Overview */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">{tokenData.symbol}</h2>
                <p className="text-muted-foreground">{tokenData.name}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold" aria-label={`Price: $${tokenData.price}`}>
                  ${tokenData.price}
                </p>
                <p 
                  className={`text-sm ${tokenData.priceChange >= 0 ? "text-green-500" : "text-red-500"}`}
                  aria-label={`${tokenData.priceChange >= 0 ? "Up" : "Down"} ${Math.abs(tokenData.priceChange)}%`}
                >
                  {tokenData.priceChange >= 0 ? "+" : ""}{tokenData.priceChange}%
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <dt className="text-sm text-muted-foreground mb-1">Market Cap</dt>
                <dd className="font-semibold">${(tokenData.marketCap / 1000000).toFixed(2)}M</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground mb-1">Holders</dt>
                <dd className="font-semibold">{tokenData.holders.toLocaleString()}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground mb-1">Liquidity</dt>
                <dd className="font-semibold">${(tokenData.liquidity / 1000).toFixed(0)}K</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground mb-1">Risk Score</dt>
                <dd className="font-semibold">{tokenData.riskScore}/10</dd>
              </div>
            </dl>
          </Card>

          {/* Analysis Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-lg">Price Action</h3>
              </div>
              <dl className="space-y-3">
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">24h High</dt>
                  <dd className="font-medium">${(tokenData.price * 1.15).toFixed(4)}</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">24h Low</dt>
                  <dd className="font-medium">${(tokenData.price * 0.88).toFixed(4)}</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">24h Volume</dt>
                  <dd className="font-medium">${(tokenData.marketCap * 0.15 / 1000000).toFixed(2)}M</dd>
                </div>
              </dl>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-secondary" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-lg">Holder Analysis</h3>
              </div>
              <dl className="space-y-3">
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">Top 10 Holders</dt>
                  <dd className="font-medium">42.5%</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">Dev Wallet</dt>
                  <dd className="font-medium">5.2%</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">Holder Growth (7d)</dt>
                  <dd className="font-medium text-green-500">+8.4%</dd>
                </div>
              </dl>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-lg">Liquidity Info</h3>
              </div>
              <dl className="space-y-3">
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">LP Locked</dt>
                  <dd className="font-medium text-green-500">Yes (95%)</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">Lock Duration</dt>
                  <dd className="font-medium">365 days</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">Pool Ratio</dt>
                  <dd className="font-medium">50/50</dd>
                </div>
              </dl>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-lg">Security Analysis</h3>
              </div>
              <dl className="space-y-3">
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">Contract Verified</dt>
                  <dd className="font-medium text-green-500">Yes</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">Honeypot Risk</dt>
                  <dd className="font-medium text-green-500">Low</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">Ownership Renounced</dt>
                  <dd className="font-medium text-yellow-500">No</dd>
                </div>
              </dl>
            </Card>
          </div>
        </>
      )}

      {/* Empty State */}
      {!tokenData && !loading && !error && (
        <Card 
          className="p-12 text-center bg-card/50 backdrop-blur-sm border-primary/20"
          role="status"
        >
          <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" aria-hidden="true" />
          <h3 className="font-semibold text-lg mb-2">Ready to Analyze</h3>
          <p className="text-muted-foreground">
            Enter a token address or symbol above to get detailed insights
          </p>
        </Card>
      )}
    </div>
  );
};
