import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Play, Pause, Trash2, TrendingUp, TrendingDown } from "lucide-react";
import { toast } from "sonner";

interface BotManagerProps {
  userId: string;
}

export const BotManager = ({ userId }: BotManagerProps) => {
  const [bots, setBots] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBots();
  }, [userId]);

  const loadBots = async () => {
    try {
      const { data, error } = await supabase
        .from("trading_bots")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setBots(data || []);
    } catch (error) {
      console.error("Error loading bots:", error);
    } finally {
      setLoading(false);
    }
  };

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
    } catch (error) {
      toast.error("Failed to update bot status");
    }
  };

  const deleteBot = async (botId: string) => {
    try {
      const { error } = await supabase.from("trading_bots").delete().eq("id", botId);
      if (error) throw error;
      toast.success("Bot deleted");
      loadBots();
    } catch (error) {
      toast.error("Failed to delete bot");
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading bots...</div>;
  }

  if (bots.length === 0) {
    return (
      <Card className="p-12 text-center bg-card/50 backdrop-blur-sm border-primary/20">
        <p className="text-muted-foreground mb-4">No trading bots created yet</p>
        <p className="text-sm text-muted-foreground">Create your first bot to start automated trading</p>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {bots.map((bot) => (
        <Card key={bot.id} className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold">{bot.name}</h3>
              <p className="text-sm text-muted-foreground capitalize">{bot.strategy} Strategy</p>
            </div>
            <Badge variant={bot.status === "active" ? "default" : "secondary"}>
              {bot.status}
            </Badge>
          </div>

          <div className="space-y-3 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Trades:</span>
              <span className="font-medium">{bot.total_trades}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Success Rate:</span>
              <span className="font-medium">
                {bot.total_trades > 0
                  ? `${((bot.successful_trades / bot.total_trades) * 100).toFixed(1)}%`
                  : "0%"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total P&L:</span>
              <span className={`font-medium flex items-center gap-1 ${bot.total_profit >= 0 ? "text-green-500" : "text-red-500"}`}>
                {bot.total_profit >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                ${Math.abs(bot.total_profit).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Max Investment:</span>
              <span className="font-medium">${bot.max_investment}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              className="flex-1"
              variant={bot.status === "active" ? "outline" : "default"}
              onClick={() => toggleBot(bot.id, bot.status)}
            >
              {bot.status === "active" ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Activate
                </>
              )}
            </Button>
            <Button
              variant="destructive"
              size="icon"
              onClick={() => deleteBot(bot.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};
