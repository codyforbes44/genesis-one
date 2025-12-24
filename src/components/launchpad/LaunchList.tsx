import { useState, useEffect, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink, Twitter, Send, Globe, AlertCircle, RefreshCw } from "lucide-react";
import { CardSkeleton } from "@/components/ui/loading-skeleton";

export const LaunchList = () => {
  const [launches, setLaunches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadLaunches = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from("token_launches")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;
      setLaunches(data || []);
    } catch (err) {
      console.error("Error loading launches:", err);
      setError(err instanceof Error ? err : new Error("Failed to load launches"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLaunches();
  }, [loadLaunches]);

  if (loading) {
    return (
      <div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        role="status"
        aria-label="Loading token launches"
      >
        {[1, 2, 3].map((i) => (
          <CardSkeleton key={i} className="h-64" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-8 bg-destructive/10 border-destructive/30">
        <div className="flex flex-col items-center text-center gap-4">
          <AlertCircle className="w-12 h-12 text-destructive" aria-hidden="true" />
          <div>
            <h3 className="font-semibold text-lg mb-1">Failed to load launches</h3>
            <p className="text-sm text-muted-foreground mb-4">{error.message}</p>
          </div>
          <Button onClick={loadLaunches} variant="outline" className="gap-2">
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Try Again
          </Button>
        </div>
      </Card>
    );
  }

  if (launches.length === 0) {
    return (
      <Card 
        className="p-12 text-center bg-card/50 backdrop-blur-sm border-primary/20"
        role="status"
      >
        <p className="text-muted-foreground">No token launches yet. Be the first to launch!</p>
      </Card>
    );
  }

  return (
    <div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      role="list"
      aria-label="Token launches"
    >
      {launches.map((launch) => (
        <Card 
          key={launch.id} 
          className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all"
          role="listitem"
          aria-label={`Token: ${launch.token_name}`}
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold">{launch.token_symbol}</h3>
              <p className="text-sm text-muted-foreground">{launch.token_name}</p>
            </div>
            <Badge 
              variant={launch.status === "live" ? "default" : "secondary"}
              aria-label={`Status: ${launch.status}`}
            >
              {launch.status}
            </Badge>
          </div>

          <dl className="space-y-3 mb-4">
            <div className="flex justify-between text-sm">
              <dt className="text-muted-foreground">Chain:</dt>
              <dd className="font-medium capitalize">{launch.chain}</dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-muted-foreground">Supply:</dt>
              <dd className="font-medium">{launch.total_supply?.toLocaleString()}</dd>
            </div>
            {launch.initial_price && (
              <div className="flex justify-between text-sm">
                <dt className="text-muted-foreground">Price:</dt>
                <dd className="font-medium">${launch.initial_price}</dd>
              </div>
            )}
          </dl>

          {launch.description && (
            <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
              {launch.description}
            </p>
          )}

          <nav className="flex gap-2 mb-4" aria-label={`Social links for ${launch.token_symbol}`}>
            {launch.website_url && (
              <Button size="sm" variant="ghost" asChild>
                <a 
                  href={launch.website_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Visit website"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </a>
              </Button>
            )}
            {launch.twitter_url && (
              <Button size="sm" variant="ghost" asChild>
                <a 
                  href={launch.twitter_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Visit Twitter"
                >
                  <Twitter className="w-4 h-4" aria-hidden="true" />
                </a>
              </Button>
            )}
            {launch.telegram_url && (
              <Button size="sm" variant="ghost" asChild>
                <a 
                  href={launch.telegram_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Join Telegram"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </a>
              </Button>
            )}
          </nav>

          <Button 
            className="w-full" 
            disabled={launch.status !== "live"}
            aria-label={launch.status === "live" ? `View ${launch.token_symbol} launch` : `${launch.token_symbol} coming soon`}
          >
            <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
            {launch.status === "live" ? "View Launch" : "Coming Soon"}
          </Button>
        </Card>
      ))}
    </div>
  );
};
