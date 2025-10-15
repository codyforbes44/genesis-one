import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Rocket, Loader2 } from "lucide-react";

interface LaunchpadFormProps {
  userId: string;
}

export const LaunchpadForm = ({ userId }: LaunchpadFormProps) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    token_name: "",
    token_symbol: "",
    chain: "solana",
    total_supply: "",
    initial_price: "",
    liquidity_amount: "",
    description: "",
    website_url: "",
    twitter_url: "",
    telegram_url: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from("token_launches").insert([
        {
          user_id: userId,
          ...formData,
          total_supply: parseInt(formData.total_supply),
          initial_price: parseFloat(formData.initial_price),
          liquidity_amount: parseFloat(formData.liquidity_amount),
          status: "draft",
        },
      ]);

      if (error) throw error;

      toast.success("Token launch created successfully!");
      setFormData({
        token_name: "",
        token_symbol: "",
        chain: "solana",
        total_supply: "",
        initial_price: "",
        liquidity_amount: "",
        description: "",
        website_url: "",
        twitter_url: "",
        telegram_url: "",
      });
    } catch (error: any) {
      toast.error(error.message || "Failed to create token launch");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="token_name">Token Name *</Label>
            <Input
              id="token_name"
              value={formData.token_name}
              onChange={(e) => setFormData({ ...formData, token_name: e.target.value })}
              placeholder="e.g., Genesis Token"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="token_symbol">Token Symbol *</Label>
            <Input
              id="token_symbol"
              value={formData.token_symbol}
              onChange={(e) => setFormData({ ...formData, token_symbol: e.target.value })}
              placeholder="e.g., GEN"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="chain">Blockchain *</Label>
            <Select value={formData.chain} onValueChange={(value) => setFormData({ ...formData, chain: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="solana">Solana</SelectItem>
                <SelectItem value="ethereum">Ethereum</SelectItem>
                <SelectItem value="bsc">BSC</SelectItem>
                <SelectItem value="polygon">Polygon</SelectItem>
                <SelectItem value="base">Base</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="total_supply">Total Supply *</Label>
            <Input
              id="total_supply"
              type="number"
              value={formData.total_supply}
              onChange={(e) => setFormData({ ...formData, total_supply: e.target.value })}
              placeholder="1000000000"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="initial_price">Initial Price (USD)</Label>
            <Input
              id="initial_price"
              type="number"
              step="0.00000001"
              value={formData.initial_price}
              onChange={(e) => setFormData({ ...formData, initial_price: e.target.value })}
              placeholder="0.001"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="liquidity_amount">Liquidity Amount (USD)</Label>
            <Input
              id="liquidity_amount"
              type="number"
              step="0.01"
              value={formData.liquidity_amount}
              onChange={(e) => setFormData({ ...formData, liquidity_amount: e.target.value })}
              placeholder="10000"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe your token and project..."
            rows={4}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="website_url">Website URL</Label>
            <Input
              id="website_url"
              type="url"
              value={formData.website_url}
              onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
              placeholder="https://yourproject.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="twitter_url">Twitter URL</Label>
            <Input
              id="twitter_url"
              type="url"
              value={formData.twitter_url}
              onChange={(e) => setFormData({ ...formData, twitter_url: e.target.value })}
              placeholder="https://twitter.com/..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="telegram_url">Telegram URL</Label>
            <Input
              id="telegram_url"
              type="url"
              value={formData.telegram_url}
              onChange={(e) => setFormData({ ...formData, telegram_url: e.target.value })}
              placeholder="https://t.me/..."
            />
          </div>
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Creating Launch...
            </>
          ) : (
            <>
              <Rocket className="w-4 h-4 mr-2" />
              Create Token Launch
            </>
          )}
        </Button>
      </form>
    </Card>
  );
};
