import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink, Twitter, Send, Globe } from "lucide-react";

export const LaunchList = () => {
  const [launches, setLaunches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLaunches();
  }, []);

  const loadLaunches = async () => {
    try {
      const { data, error } = await supabase
        .from("token_launches")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setLaunches(data || []);
    } catch (error) {
      console.error("Error loading launches:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 animate-pulse">
            <div className="h-48 bg-muted/20 rounded-lg" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {launches.map((launch) => (
        <Card key={launch.id} className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold">{launch.token_symbol}</h3>
              <p className="text-sm text-muted-foreground">{launch.token_name}</p>
            </div>
            <Badge variant={launch.status === "live" ? "default" : "secondary"}>
              {launch.status}
            </Badge>
          </div>

          <div className="space-y-3 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Chain:</span>
              <span className="font-medium capitalize">{launch.chain}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Supply:</span>
              <span className="font-medium">{launch.total_supply.toLocaleString()}</span>
            </div>
            {launch.initial_price && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Price:</span>
                <span className="font-medium">${launch.initial_price}</span>
              </div>
            )}
          </div>

          {launch.description && (
            <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
              {launch.description}
            </p>
          )}

          <div className="flex gap-2 mb-4">
            {launch.website_url && (
              <Button size="sm" variant="ghost" asChild>
                <a href={launch.website_url} target="_blank" rel="noopener noreferrer">
                  <Globe className="w-4 h-4" />
                </a>
              </Button>
            )}
            {launch.twitter_url && (
              <Button size="sm" variant="ghost" asChild>
                <a href={launch.twitter_url} target="_blank" rel="noopener noreferrer">
                  <Twitter className="w-4 h-4" />
                </a>
              </Button>
            )}
            {launch.telegram_url && (
              <Button size="sm" variant="ghost" asChild>
                <a href={launch.telegram_url} target="_blank" rel="noopener noreferrer">
                  <Send className="w-4 h-4" />
                </a>
              </Button>
            )}
          </div>

          <Button className="w-full" disabled={launch.status !== "live"}>
            <ExternalLink className="w-4 h-4 mr-2" />
            {launch.status === "live" ? "View Launch" : "Coming Soon"}
          </Button>
        </Card>
      ))}
    </div>
  );
};
