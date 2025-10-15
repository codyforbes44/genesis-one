import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Search, ExternalLink, Shield } from "lucide-react";

interface AppBrowserProps {
  userId: string;
}

const FEATURED_APPS = [
  {
    name: "Uniswap",
    url: "https://app.uniswap.org",
    icon: "🦄",
    category: "DEX",
    description: "Leading decentralized exchange for token swaps",
  },
  {
    name: "OpenSea",
    url: "https://opensea.io",
    icon: "🌊",
    category: "NFT",
    description: "World's largest NFT marketplace",
  },
  {
    name: "Aave",
    url: "https://app.aave.com",
    icon: "👻",
    category: "Lending",
    description: "Decentralized lending and borrowing protocol",
  },
  {
    name: "Jupiter",
    url: "https://jup.ag",
    icon: "⚡",
    category: "DEX",
    description: "Best swap aggregator on Solana",
  },
  {
    name: "MagicEden",
    url: "https://magiceden.io",
    icon: "✨",
    category: "NFT",
    description: "Premier NFT marketplace on Solana",
  },
  {
    name: "Raydium",
    url: "https://raydium.io",
    icon: "☀️",
    category: "DEX",
    description: "Automated market maker on Solana",
  },
];

export const AppBrowser = ({ userId }: AppBrowserProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [connectedApps, setConnectedApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConnectedApps();
  }, [userId]);

  const loadConnectedApps = async () => {
    try {
      const { data, error } = await supabase
        .from("connected_apps")
        .select("*")
        .eq("user_id", userId)
        .eq("is_active", true);

      if (error) throw error;
      setConnectedApps(data || []);
    } catch (error) {
      console.error("Error loading connected apps:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredApps = FEATURED_APPS.filter(
    (app) =>
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isConnected = (appName: string) =>
    connectedApps.some((app) => app.app_name === appName);

  return (
    <div className="space-y-6">
      {/* Search */}
      <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search apps..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </Card>

      {/* Categories */}
      <div className="flex gap-2 flex-wrap">
        <Badge variant="outline" className="cursor-pointer">All</Badge>
        <Badge variant="outline" className="cursor-pointer">DEX</Badge>
        <Badge variant="outline" className="cursor-pointer">NFT</Badge>
        <Badge variant="outline" className="cursor-pointer">Lending</Badge>
        <Badge variant="outline" className="cursor-pointer">Gaming</Badge>
        <Badge variant="outline" className="cursor-pointer">Social</Badge>
      </div>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredApps.map((app) => (
          <Card
            key={app.name}
            className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-2xl">
                  {app.icon}
                </div>
                <div>
                  <h3 className="font-bold">{app.name}</h3>
                  <Badge variant="secondary" className="text-xs">
                    {app.category}
                  </Badge>
                </div>
              </div>
              {isConnected(app.name) && (
                <Shield className="w-5 h-5 text-primary" />
              )}
            </div>

            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {app.description}
            </p>

            <Button
              className="w-full"
              variant={isConnected(app.name) ? "outline" : "default"}
              asChild
            >
              <a href={app.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                {isConnected(app.name) ? "Open App" : "Connect & Launch"}
              </a>
            </Button>
          </Card>
        ))}
      </div>

      {/* Connected Apps */}
      {connectedApps.length > 0 && (
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <h3 className="font-semibold mb-4">Your Connected Apps</h3>
          <div className="space-y-3">
            {connectedApps.map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between p-4 bg-muted/20 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">{app.app_name}</p>
                    <p className="text-sm text-muted-foreground">
                      Last used: {new Date(app.last_used_at || app.connected_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href={app.app_url} target="_blank" rel="noopener noreferrer">
                    Open
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
