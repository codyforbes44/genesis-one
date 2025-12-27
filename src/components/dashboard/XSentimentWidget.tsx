import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  RefreshCw, 
  Twitter, 
  Flame,
  BarChart3,
  Zap
} from "lucide-react";
import { XVerifiedBadge } from "@/components/XVerifiedBadge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface CoinSentiment {
  symbol: string;
  name: string;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  score: number;
  volume: 'high' | 'medium' | 'low';
  trending_topics: string[];
  key_narrative: string;
}

interface TrendingTopic {
  topic: string;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  mentions: string;
}

interface SentimentData {
  coins: CoinSentiment[];
  trending_topics: TrendingTopic[];
  market_mood: string;
  last_updated: string;
  citations?: { url: string; title?: string }[];
}

const getSentimentIcon = (sentiment: string) => {
  switch (sentiment) {
    case 'bullish':
      return <TrendingUp className="w-4 h-4 text-green-500" />;
    case 'bearish':
      return <TrendingDown className="w-4 h-4 text-red-500" />;
    default:
      return <Minus className="w-4 h-4 text-yellow-500" />;
  }
};

const getSentimentColor = (sentiment: string) => {
  switch (sentiment) {
    case 'bullish':
      return 'text-green-500 bg-green-500/10 border-green-500/30';
    case 'bearish':
      return 'text-red-500 bg-red-500/10 border-red-500/30';
    default:
      return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30';
  }
};

const getScoreColor = (score: number) => {
  if (score >= 50) return 'text-green-500';
  if (score >= 20) return 'text-green-400';
  if (score > -20) return 'text-yellow-500';
  if (score > -50) return 'text-orange-500';
  return 'text-red-500';
};

const getVolumeIcon = (volume: string) => {
  switch (volume) {
    case 'high':
      return <Flame className="w-3 h-3 text-orange-500" />;
    case 'medium':
      return <BarChart3 className="w-3 h-3 text-blue-500" />;
    default:
      return <Zap className="w-3 h-3 text-muted-foreground" />;
  }
};

export const XSentimentWidget = () => {
  const [data, setData] = useState<SentimentData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchSentiment = async (showToast = false) => {
    try {
      if (showToast) setIsRefreshing(true);
      
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/x-sentiment`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({}),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch sentiment data');
      }

      const sentimentData = await response.json();
      setData(sentimentData);
      
      if (showToast) {
        toast.success('Sentiment data refreshed');
      }
    } catch (error) {
      console.error('Error fetching sentiment:', error);
      if (showToast) {
        toast.error('Failed to refresh sentiment data');
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchSentiment();
    
    // Refresh every 5 minutes
    const interval = setInterval(() => fetchSentiment(), 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (isLoading) {
    return (
      <Card className="border-primary/20 bg-card/80 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-primary/20 bg-card/80 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Twitter className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg">X Sentiment</span>
                <XVerifiedBadge size="sm" />
              </div>
              <div className="text-xs text-muted-foreground font-normal">
                Real-time crypto sentiment from X
              </div>
            </div>
          </CardTitle>
          <div className="flex items-center gap-2">
            {data?.last_updated && (
              <span className="text-xs text-muted-foreground">
                Updated {formatTime(data.last_updated)}
              </span>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => fetchSentiment(true)}
              disabled={isRefreshing}
            >
              <RefreshCw className={cn("w-4 h-4", isRefreshing && "animate-spin")} />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Market Mood */}
        {data?.market_mood && (
          <div className="p-3 rounded-lg bg-muted/30 border border-primary/10">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Market Mood:</span> {data.market_mood}
            </p>
          </div>
        )}

        {/* Coin Sentiments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {data?.coins?.map((coin) => (
            <div
              key={coin.symbol}
              className="p-3 rounded-lg bg-muted/20 border border-primary/10 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-foreground">{coin.symbol}</span>
                  <Badge variant="outline" className={cn("text-xs", getSentimentColor(coin.sentiment))}>
                    {getSentimentIcon(coin.sentiment)}
                    <span className="ml-1 capitalize">{coin.sentiment}</span>
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  {getVolumeIcon(coin.volume)}
                  <span className={cn("font-mono text-sm font-bold", getScoreColor(coin.score))}>
                    {coin.score > 0 ? '+' : ''}{coin.score}
                  </span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                {coin.key_narrative}
              </p>
              {coin.trending_topics?.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {coin.trending_topics.slice(0, 3).map((topic, i) => (
                    <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                      #{topic}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Trending Topics */}
        {data?.trending_topics && data.trending_topics.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
              <Flame className="w-4 h-4 text-orange-500" />
              Trending on Crypto X
            </h4>
            <div className="flex flex-wrap gap-2">
              {data.trending_topics.map((topic, i) => (
                <Badge
                  key={i}
                  variant="outline"
                  className={cn("text-xs", getSentimentColor(topic.sentiment))}
                >
                  {getSentimentIcon(topic.sentiment)}
                  <span className="ml-1">{topic.topic}</span>
                  {topic.mentions && (
                    <span className="ml-1 text-muted-foreground">({topic.mentions})</span>
                  )}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Citations */}
        {data?.citations && data.citations.length > 0 && (
          <div className="pt-2 border-t border-primary/10">
            <p className="text-[10px] text-muted-foreground">
              Sources: {data.citations.length} X posts analyzed
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
