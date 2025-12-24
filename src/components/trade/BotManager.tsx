import { useState, useEffect, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Play, Pause, Trash2, TrendingUp, TrendingDown, AlertCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { CardSkeleton } from "@/components/ui/loading-skeleton";

interface BotManagerProps {
  userId: string;
}

export const BotManager = ({ userId }: BotManagerProps) => {
  const [bots, setBots] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadBots = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from("trading_bots")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;
      setBots(data || []);
    } catch (err) {
      console.error("Error loading bots:", err);
      setError(err instanceof Error ? err : new Error("Failed to load bots"));
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadBots();
  }, [loadBots]);

  const toggleBot = async (botId: string, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "paused" : "active";
    try {
      const { error } = await supabase
        .from("trading_bots")
        .update({ status: newStatus })
        .eq("id", botId);

      if (error) throw error;
      toast.success(`Bot ${newStatus === "active" ? "activated" : "paused"}`);
      loadBots();
    } catch (err) {
      toast.error("Failed to update bot status");
    }
  };

  const deleteBot = async (botId: string) => {
    try {
      const { error } = await supabase.from("trading_bots").delete().eq("id", botId);
      if (error) throw error;
      toast.success("Bot deleted");
      loadBots();
    } catch (err) {
      toast.error("Failed to delete bot");
    }
  };

  if (loading) {
    return (
      <div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6" 
        role="status" 
        aria-label="Loading trading bots"
      >
        <CardSkeleton className="h-64" />
        <CardSkeleton className="h-64" />
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-8 bg-destructive/10 border-destructive/30">
        <div className="flex flex-col items-center text-center gap-4">
          <AlertCircle className="w-12 h-12 text-destructive" aria-hidden="true" />
          <div>
            <h3 className="font-semibold text-lg mb-1">Failed to load bots</h3>
            <p className="text-sm text-muted-foreground mb-4">{error.message}</p>
          </div>
          <Button onClick={loadBots} variant="outline" className="gap-2">
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Try Again
          </Button>
        </div>
      </Card>
    );
  }

  if (bots.length === 0) {
    return (
      <Card 
        className="p-12 text-center bg-card/50 backdrop-blur-sm border-primary/20"
        role="status"
        aria-label="No trading bots"
      >
        <p className="text-muted-foreground mb-4">No trading bots created yet</p>
        <p className="text-sm text-muted-foreground">Create your first bot to start automated trading</p>
      </Card>
    );
  }

  return (
    <div 
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
      role="list"
      aria-label="Your trading bots"
    >
      {bots.map((bot) => (
        <Card 
          key={bot.id} 
          className="p-6 bg-card/50 backdrop-blur-sm border-primary/20"
          role="listitem"
          aria-label={`Trading bot: ${bot.name}`}
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold">{bot.name}</h3>
              <p className="text-sm text-muted-foreground capitalize">{bot.strategy} Strategy</p>
            </div>
            <Badge 
              variant={bot.status === "active" ? "default" : "secondary"}
              aria-label={`Status: ${bot.status}`}
            >
              {bot.status}
            </Badge>
          </div>

          <dl className="space-y-3 mb-4">
            <div className="flex justify-between text-sm">
              <dt className="text-muted-foreground">Total Trades:</dt>
              <dd className="font-medium">{bot.total_trades || 0}</dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-muted-foreground">Success Rate:</dt>
              <dd className="font-medium">
                {bot.total_trades > 0
                  ? `${(((bot.successful_trades || 0) / bot.total_trades) * 100).toFixed(1)}%`
                  : "0%"}
              </dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-muted-foreground">Total P&L:</dt>
              <dd className={`font-medium flex items-center gap-1 ${(bot.total_profit || 0) >= 0 ? "text-green-500" : "text-red-500"}`}>
                {(bot.total_profit || 0) >= 0 ? (
                  <TrendingUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <TrendingDown className="w-4 h-4" aria-hidden="true" />
                )}
                ${Math.abs(bot.total_profit || 0).toFixed(2)}
              </dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-muted-foreground">Max Investment:</dt>
              <dd className="font-medium">${bot.max_investment}</dd>
            </div>
          </dl>

          <div className="flex gap-2">
            <Button
              className="flex-1"
              variant={bot.status === "active" ? "outline" : "default"}
              onClick={() => toggleBot(bot.id, bot.status)}
              aria-label={bot.status === "active" ? `Pause bot ${bot.name}` : `Activate bot ${bot.name}`}
            >
              {bot.status === "active" ? (
                <>
                  <Pause className="w-4 h-4 mr-2" aria-hidden="true" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" aria-hidden="true" />
                  Activate
                </>
              )}
            </Button>
            <Button
              variant="destructive"
              size="icon"
              onClick={() => deleteBot(bot.id)}
              aria-label={`Delete bot ${bot.name}`}
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};
