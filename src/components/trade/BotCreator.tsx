import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Bot, Loader2 } from "lucide-react";

interface BotCreatorProps {
  userId: string;
}

export const BotCreator = ({ userId }: BotCreatorProps) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    strategy: "dca",
    target_tokens: "",
    max_investment: "",
    stop_loss_percentage: "10",
    take_profit_percentage: "20",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from("trading_bots").insert([
        {
          user_id: userId,
          name: formData.name,
          strategy: formData.strategy,
          target_tokens: formData.target_tokens.split(",").map(t => t.trim()),
          max_investment: parseFloat(formData.max_investment),
          stop_loss_percentage: parseFloat(formData.stop_loss_percentage),
          take_profit_percentage: parseFloat(formData.take_profit_percentage),
          status: "paused",
        },
      ]);

      if (error) throw error;

      toast.success("Trading bot created successfully!");
      setFormData({
        name: "",
        strategy: "dca",
        target_tokens: "",
        max_investment: "",
        stop_loss_percentage: "10",
        take_profit_percentage: "20",
      });
    } catch (error: any) {
      toast.error(error.message || "Failed to create bot");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Bot Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="My Trading Bot"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="strategy">Strategy *</Label>
          <Select value={formData.strategy} onValueChange={(value) => setFormData({ ...formData, strategy: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dca">Dollar Cost Averaging (DCA)</SelectItem>
              <SelectItem value="momentum">Momentum Trading</SelectItem>
              <SelectItem value="arbitrage">Arbitrage</SelectItem>
              <SelectItem value="grid">Grid Trading</SelectItem>
              <SelectItem value="scalping">Scalping</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="target_tokens">Target Tokens *</Label>
          <Input
            id="target_tokens"
            value={formData.target_tokens}
            onChange={(e) => setFormData({ ...formData, target_tokens: e.target.value })}
            placeholder="SOL, ETH, USDC (comma separated)"
            required
          />
          <p className="text-xs text-muted-foreground">Enter token symbols separated by commas</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="max_investment">Max Investment (USD) *</Label>
            <Input
              id="max_investment"
              type="number"
              step="0.01"
              value={formData.max_investment}
              onChange={(e) => setFormData({ ...formData, max_investment: e.target.value })}
              placeholder="1000"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="stop_loss">Stop Loss (%)</Label>
            <Input
              id="stop_loss"
              type="number"
              step="0.1"
              value={formData.stop_loss_percentage}
              onChange={(e) => setFormData({ ...formData, stop_loss_percentage: e.target.value })}
              placeholder="10"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="take_profit">Take Profit (%)</Label>
            <Input
              id="take_profit"
              type="number"
              step="0.1"
              value={formData.take_profit_percentage}
              onChange={(e) => setFormData({ ...formData, take_profit_percentage: e.target.value })}
              placeholder="20"
            />
          </div>
        </div>

        <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <h4 className="font-semibold mb-2">AI Configuration</h4>
          <p className="text-sm text-muted-foreground">
            Your bot will use AI to analyze market conditions, optimize entry/exit points, and adjust strategy parameters in real-time.
          </p>
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Creating Bot...
            </>
          ) : (
            <>
              <Bot className="w-4 h-4 mr-2" />
              Create Trading Bot
            </>
          )}
        </Button>
      </form>
    </Card>
  );
};
