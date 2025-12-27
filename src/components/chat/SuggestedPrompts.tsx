import { Lightbulb, TrendingUp, Shield, Coins, BookOpen, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
  disabled?: boolean;
}

const SUGGESTED_PROMPTS = [
  {
    icon: TrendingUp,
    label: "Market Analysis",
    prompt: "What are the current key trends in the cryptocurrency market that I should be aware of?"
  },
  {
    icon: Shield,
    label: "Security Best Practices",
    prompt: "What are the essential security practices for protecting my crypto assets and private keys?"
  },
  {
    icon: Coins,
    label: "DeFi Strategies",
    prompt: "Explain the most effective DeFi strategies for yield optimization while managing risk."
  },
  {
    icon: BookOpen,
    label: "Bitcoin Philosophy",
    prompt: "What is the cypherpunk philosophy behind Bitcoin and why does it matter for digital sovereignty?"
  },
  {
    icon: Zap,
    label: "Layer 2 Solutions",
    prompt: "Compare the major Layer 2 scaling solutions and their trade-offs for Ethereum and Bitcoin."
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
        Suggested Topics
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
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
