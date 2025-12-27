import { Lightbulb, TrendingUp, Shield, Coins, Twitter, Zap, Newspaper, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
  disabled?: boolean;
}

const SUGGESTED_PROMPTS = [
  {
    icon: Radio,
    label: "Live BTC News",
    prompt: "What's the latest breaking news on Bitcoin in the last 24 hours?"
  },
  {
    icon: Twitter,
    label: "X Crypto Sentiment",
    prompt: "What are crypto influencers on X saying about the market today? Analyze the current sentiment."
  },
  {
    icon: TrendingUp,
    label: "ETH Price Analysis",
    prompt: "What's the current Ethereum price action and what are analysts saying about it on X?"
  },
  {
    icon: Newspaper,
    label: "DeFi News",
    prompt: "What are the top DeFi news stories and developments from the past week?"
  },
  {
    icon: Coins,
    label: "Altcoin Buzz",
    prompt: "Which altcoins are trending on X right now and why? Include recent posts from verified accounts."
  },
  {
    icon: Shield,
    label: "Security Alerts",
    prompt: "Are there any recent crypto security incidents, hacks, or scam warnings I should know about?"
  },
  {
    icon: Zap,
    label: "Layer 2 Updates",
    prompt: "What are the latest developments in Layer 2 solutions for Bitcoin and Ethereum?"
  },
  {
    icon: Lightbulb,
    label: "Genesis One Mission",
    prompt: "Tell me about the mission of רֵאשִׁית אֶחָד and how it embodies the principles of decentralization."
  }
];

export const SuggestedPrompts = ({ onSelect, disabled }: SuggestedPromptsProps) => {
  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
        Real-Time Intelligence
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {SUGGESTED_PROMPTS.map((item, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            className="h-auto py-2 px-3 flex items-center gap-2 justify-start text-left border-primary/20 hover:bg-primary/10 hover:border-primary/40 transition-all"
            onClick={() => onSelect(item.prompt)}
            disabled={disabled}
          >
            <item.icon className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-xs truncate">{item.label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};
