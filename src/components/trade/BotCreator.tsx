import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Bot, Loader2, Settings2, TrendingUp, Shield, Zap, Info } from "lucide-react";

interface BotCreatorProps {
  userId: string;
}

interface StrategyConfig {
  label: string;
  description: string;
  icon: typeof TrendingUp;
  riskLevel: "low" | "medium" | "high";
  defaultSettings: {
    stopLoss: number;
    takeProfit: number;
    maxTrades: number;
  };
}

const STRATEGIES: Record<string, StrategyConfig> = {
  dca: {
    label: "Dollar Cost Averaging",
    description: "Invest fixed amounts at regular intervals to reduce volatility impact",
    icon: Shield,
    riskLevel: "low",
    defaultSettings: { stopLoss: 15, takeProfit: 30, maxTrades: 10 },
  },
  momentum: {
    label: "Momentum Trading",
    description: "Follow market trends and ride price movements",
    icon: TrendingUp,
    riskLevel: "medium",
    defaultSettings: { stopLoss: 10, takeProfit: 25, maxTrades: 20 },
  },
  arbitrage: {
    label: "Arbitrage",
    description: "Exploit price differences across exchanges",
    icon: Zap,
    riskLevel: "low",
    defaultSettings: { stopLoss: 5, takeProfit: 10, maxTrades: 50 },
  },
  grid: {
    label: "Grid Trading",
    description: "Place buy/sell orders at set intervals within a price range",
    icon: Settings2,
    riskLevel: "medium",
    defaultSettings: { stopLoss: 12, takeProfit: 20, maxTrades: 30 },
  },
  scalping: {
    label: "Scalping",
    description: "Make many small trades for quick profits",
    icon: Zap,
    riskLevel: "high",
    defaultSettings: { stopLoss: 5, takeProfit: 8, maxTrades: 100 },
  },
};

export const BotCreator = ({ userId }: BotCreatorProps) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    strategy: "dca",
    target_tokens: "",
    max_investment: "",
    stop_loss_percentage: 15,
    take_profit_percentage: 30,
  });

  const [advancedSettings, setAdvancedSettings] = useState({
    useAI: true,
    maxDailyTrades: 10,
    tradeOnlyDuringVolatility: false,
    enableNotifications: true,
    riskTolerance: 50,
  });

  const selectedStrategy = STRATEGIES[formData.strategy];

  const handleStrategyChange = (strategy: string) => {
    const config = STRATEGIES[strategy];
    setFormData({
      ...formData,
      strategy,
      stop_loss_percentage: config.defaultSettings.stopLoss,
      take_profit_percentage: config.defaultSettings.takeProfit,
    });
    setAdvancedSettings(prev => ({
      ...prev,
      maxDailyTrades: config.defaultSettings.maxTrades,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const tokens = formData.target_tokens.split(",").map(t => t.trim().toUpperCase()).filter(Boolean);
      
      if (tokens.length === 0) {
        throw new Error("Please enter at least one target token");
      }

      if (!formData.max_investment || parseFloat(formData.max_investment) <= 0) {
        throw new Error("Please enter a valid investment amount");
      }

      const { error } = await supabase.from("trading_bots").insert([
        {
          user_id: userId,
          name: formData.name,
          strategy: formData.strategy,
          target_tokens: tokens,
          max_investment: parseFloat(formData.max_investment),
          stop_loss_percentage: formData.stop_loss_percentage,
          take_profit_percentage: formData.take_profit_percentage,
          status: "paused",
          ai_config: {
            useAI: advancedSettings.useAI,
            maxDailyTrades: advancedSettings.maxDailyTrades,
            tradeOnlyDuringVolatility: advancedSettings.tradeOnlyDuringVolatility,
            enableNotifications: advancedSettings.enableNotifications,
            riskTolerance: advancedSettings.riskTolerance,
          },
        },
      ]);

      if (error) throw error;

      toast.success("Trading bot created successfully!");
      setFormData({
        name: "",
        strategy: "dca",
        target_tokens: "",
        max_investment: "",
        stop_loss_percentage: 15,
        take_profit_percentage: 30,
      });
    } catch (error: any) {
      toast.error(error.message || "Failed to create bot");
    } finally {
      setLoading(false);
    }
  };

  const getRiskBadge = (level: "low" | "medium" | "high") => {
    const colors = {
      low: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
      medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
      high: "bg-destructive/10 text-destructive border-destructive/30",
    };
    return <Badge className={colors[level]}>{level} risk</Badge>;
  };

  return (
    <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-primary/20 max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Bot Name */}
        <div className="space-y-2">
          <Label htmlFor="name">Bot Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="My Trading Bot"
            required
            maxLength={50}
          />
        </div>

        {/* Strategy Selection */}
        <div className="space-y-3">
          <Label>Trading Strategy *</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Object.entries(STRATEGIES).map(([key, config]) => {
              const Icon = config.icon;
              const isSelected = formData.strategy === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleStrategyChange(key)}
                  className={`p-4 rounded-lg border text-left transition-all ${
                    isSelected 
                      ? 'border-primary bg-primary/10' 
                      : 'border-primary/20 bg-background/50 hover:border-primary/40'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-primary/20' : 'bg-muted'}`}>
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-medium text-sm">{config.label}</p>
                        {getRiskBadge(config.riskLevel)}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {config.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Target Tokens */}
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

        {/* Investment & Risk Settings */}
        <div className="space-y-4">
          <Label>Investment & Risk Settings</Label>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Max Investment (USD) *</span>
              <span className="font-medium">${formData.max_investment || "0"}</span>
            </div>
            <Input
              type="number"
              step="0.01"
              min="10"
              value={formData.max_investment}
              onChange={(e) => setFormData({ ...formData, max_investment: e.target.value })}
              placeholder="1000"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Stop Loss</span>
                <span className="font-medium text-destructive">-{formData.stop_loss_percentage}%</span>
              </div>
              <Slider
                value={[formData.stop_loss_percentage]}
                onValueChange={([value]) => setFormData({ ...formData, stop_loss_percentage: value })}
                min={1}
                max={50}
                step={1}
                className="py-2"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Take Profit</span>
                <span className="font-medium text-emerald-500">+{formData.take_profit_percentage}%</span>
              </div>
              <Slider
                value={[formData.take_profit_percentage]}
                onValueChange={([value]) => setFormData({ ...formData, take_profit_percentage: value })}
                min={1}
                max={100}
                step={1}
                className="py-2"
              />
            </div>
          </div>
        </div>

        {/* Advanced Settings */}
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="advanced" className="border-primary/20">
            <AccordionTrigger className="text-sm hover:no-underline">
              <div className="flex items-center gap-2">
                <Settings2 className="w-4 h-4" />
                Advanced Configuration
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>AI-Powered Decisions</Label>
                  <p className="text-xs text-muted-foreground">Let AI optimize entry/exit points</p>
                </div>
                <Switch
                  checked={advancedSettings.useAI}
                  onCheckedChange={(checked) => setAdvancedSettings({ ...advancedSettings, useAI: checked })}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Max Daily Trades</span>
                  <span className="font-medium">{advancedSettings.maxDailyTrades}</span>
                </div>
                <Slider
                  value={[advancedSettings.maxDailyTrades]}
                  onValueChange={([value]) => setAdvancedSettings({ ...advancedSettings, maxDailyTrades: value })}
                  min={1}
                  max={100}
                  step={1}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Risk Tolerance</span>
                  <span className="font-medium">{advancedSettings.riskTolerance}%</span>
                </div>
                <Slider
                  value={[advancedSettings.riskTolerance]}
                  onValueChange={([value]) => setAdvancedSettings({ ...advancedSettings, riskTolerance: value })}
                  min={0}
                  max={100}
                  step={5}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Conservative</span>
                  <span>Aggressive</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Trade During High Volatility Only</Label>
                  <p className="text-xs text-muted-foreground">Wait for significant price movements</p>
                </div>
                <Switch
                  checked={advancedSettings.tradeOnlyDuringVolatility}
                  onCheckedChange={(checked) => setAdvancedSettings({ ...advancedSettings, tradeOnlyDuringVolatility: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Enable Notifications</Label>
                  <p className="text-xs text-muted-foreground">Get alerts for trades and alerts</p>
                </div>
                <Switch
                  checked={advancedSettings.enableNotifications}
                  onCheckedChange={(checked) => setAdvancedSettings({ ...advancedSettings, enableNotifications: checked })}
                />
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* AI Info Box */}
        <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg flex gap-3">
          <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-sm mb-1">AI-Powered Trading</h4>
            <p className="text-xs text-muted-foreground">
              Your bot uses machine learning to analyze market conditions, optimize entry/exit points, 
              and adjust strategy parameters in real-time based on historical data and current trends.
            </p>
          </div>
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
