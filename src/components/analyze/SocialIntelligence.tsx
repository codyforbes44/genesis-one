import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Twitter, TrendingUp, TrendingDown, Minus, Users, MessageCircle, Hash } from "lucide-react";

interface XMention {
  author: string;
  content: string;
  engagement: "high" | "medium" | "low";
  timestamp: string;
}

interface InfluencerMention {
  author: string;
  followers: string;
  content: string;
  sentiment: "bullish" | "bearish" | "neutral";
}

interface SocialIntelligenceProps {
  sentiment: "bullish" | "bearish" | "neutral";
  sentimentScore: number;
  volume: "high" | "medium" | "low";
  mentions: XMention[];
  influencers: InfluencerMention[];
  hashtags: string[];
  narratives: string[];
}

export const SocialIntelligence = ({
  sentiment,
  sentimentScore,
  volume,
  mentions,
  influencers,
  hashtags,
  narratives,
}: SocialIntelligenceProps) => {
  const getSentimentColor = (s: string) => {
    switch (s) {
      case "bullish": return "text-green-500";
      case "bearish": return "text-red-500";
      default: return "text-yellow-500";
    }
  };

  const getSentimentIcon = (s: string) => {
    switch (s) {
      case "bullish": return <TrendingUp className="w-5 h-5" />;
      case "bearish": return <TrendingDown className="w-5 h-5" />;
      default: return <Minus className="w-5 h-5" />;
    }
  };

  const getVolumeColor = (v: string) => {
    switch (v) {
      case "high": return "bg-green-500/20 text-green-500 border-green-500/30";
      case "medium": return "bg-yellow-500/20 text-yellow-500 border-yellow-500/30";
      default: return "bg-muted text-muted-foreground border-border";
    }
  };

  const getEngagementBadge = (e: string) => {
    switch (e) {
      case "high": return "bg-green-500/10 text-green-500";
      case "medium": return "bg-yellow-500/10 text-yellow-500";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Sentiment Overview */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-[#1DA1F2]/10 flex items-center justify-center">
            <Twitter className="w-5 h-5 text-[#1DA1F2]" />
          </div>
          <h3 className="font-semibold text-lg">X Social Intelligence</h3>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-4 rounded-lg bg-background/50">
            <div className={`flex items-center justify-center gap-2 mb-2 ${getSentimentColor(sentiment)}`}>
              {getSentimentIcon(sentiment)}
              <span className="font-bold capitalize">{sentiment}</span>
            </div>
            <p className="text-xs text-muted-foreground">Sentiment</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-background/50">
            <div className={`text-2xl font-bold mb-2 ${sentimentScore >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {sentimentScore > 0 ? '+' : ''}{sentimentScore}
            </div>
            <p className="text-xs text-muted-foreground">Score (-100 to +100)</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-background/50">
            <Badge className={`mb-2 ${getVolumeColor(volume)}`}>
              {volume.toUpperCase()}
            </Badge>
            <p className="text-xs text-muted-foreground">Discussion Volume</p>
          </div>
        </div>

        {/* Key Narratives */}
        {narratives.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Key Narratives
            </h4>
            <div className="space-y-2">
              {narratives.map((narrative, i) => (
                <div key={i} className="text-sm p-2 rounded bg-background/50 border border-border/50">
                  {narrative}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trending Hashtags */}
        {hashtags.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
              <Hash className="w-4 h-4" />
              Trending Hashtags
            </h4>
            <div className="flex flex-wrap gap-2">
              {hashtags.map((tag, i) => (
                <Badge key={i} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* Recent Mentions */}
      {mentions.length > 0 && (
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-primary" />
            Recent Mentions
          </h3>
          <div className="space-y-3">
            {mentions.map((mention, i) => (
              <div key={i} className="p-3 rounded-lg bg-background/50 border border-border/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm text-[#1DA1F2]">{mention.author}</span>
                  <div className="flex items-center gap-2">
                    <Badge className={`text-xs ${getEngagementBadge(mention.engagement)}`}>
                      {mention.engagement} engagement
                    </Badge>
                    <span className="text-xs text-muted-foreground">{mention.timestamp}</span>
                  </div>
                </div>
                <p className="text-sm text-foreground/90">{mention.content}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Influencer Mentions */}
      {influencers.length > 0 && (
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-secondary" />
            Influencer Activity
          </h3>
          <div className="space-y-3">
            {influencers.map((inf, i) => (
              <div key={i} className="p-3 rounded-lg bg-background/50 border border-border/50">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-[#1DA1F2]">{inf.author}</span>
                    <Badge variant="outline" className="text-xs">
                      {inf.followers} followers
                    </Badge>
                  </div>
                  <div className={`flex items-center gap-1 ${getSentimentColor(inf.sentiment)}`}>
                    {getSentimentIcon(inf.sentiment)}
                    <span className="text-xs capitalize">{inf.sentiment}</span>
                  </div>
                </div>
                <p className="text-sm text-foreground/90">{inf.content}</p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
