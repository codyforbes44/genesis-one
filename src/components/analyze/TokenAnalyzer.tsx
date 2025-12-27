import { useState, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Search, Loader2, TrendingUp, Users, Lock, DollarSign, AlertCircle, RefreshCw, Shield, Activity, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { CardSkeleton } from "@/components/ui/loading-skeleton";
import { supabase } from "@/integrations/supabase/client";
import { SocialIntelligence } from "./SocialIntelligence";
import { TokenNews } from "./TokenNews";
import { CitationDisplay } from "@/components/chat/CitationDisplay";

interface TokenAnalysisData {
  token: {
    symbol: string;
    name: string;
    identified: boolean;
  };
  x_analysis: {
    sentiment: "bullish" | "bearish" | "neutral";
    sentiment_score: number;
    volume: "high" | "medium" | "low";
    recent_mentions: {
      author: string;
      content: string;
      engagement: "high" | "medium" | "low";
      timestamp: string;
    }[];
    trending_hashtags: string[];
    influencer_mentions: {
      author: string;
      followers: string;
      content: string;
      sentiment: "bullish" | "bearish" | "neutral";
    }[];
    key_narratives: string[];
  };
  news: {
    title: string;
    source: string;
    published: string;
    summary: string;
    sentiment: "positive" | "negative" | "neutral";
  }[];
  market_analysis: {
    overall_sentiment: "bullish" | "bearish" | "neutral";
    confidence: "high" | "medium" | "low";
    key_drivers: string[];
    risk_signals: string[];
    opportunity_signals: string[];
  };
  community_buzz: {
    discussion_volume: "high" | "medium" | "low";
    primary_topics: string[];
    sentiment_shift: "improving" | "declining" | "stable";
  };
  citations: { url: string; title?: string; source_type?: 'x' | 'web' | 'news' }[];
  analyzed_at: string;
}

export const TokenAnalyzer = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [analysisData, setAnalysisData] = useState<TokenAnalysisData | null>(null);

  const handleSearch = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      toast.error("Please enter a token address or symbol");
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const { data, error: fnError } = await supabase.functions.invoke("token-analysis", {
        body: { query: searchQuery.trim() },
      });

      if (fnError) throw fnError;

      if (data.error) {
        throw new Error(data.error);
      }

      setAnalysisData(data);
      toast.success(`Analysis complete for ${data.token?.symbol || searchQuery}`);
    } catch (err) {
      console.error("Token analysis error:", err);
      setError(err instanceof Error ? err : new Error("Failed to analyze token"));
      toast.error(err instanceof Error ? err.message : "Failed to analyze token");
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  const retry = useCallback(() => {
    if (searchQuery) {
      handleSearch({ preventDefault: () => {} } as React.FormEvent);
    }
  }, [searchQuery, handleSearch]);

  const getSentimentColor = (s: string) => {
    switch (s) {
      case "bullish": return "text-green-500";
      case "bearish": return "text-red-500";
      default: return "text-yellow-500";
    }
  };

  const getConfidenceBadge = (level: string) => {
    switch (level) {
      case "high": return "bg-green-500/10 text-green-500 border-green-500/30";
      case "medium": return "bg-yellow-500/10 text-yellow-500 border-yellow-500/30";
      default: return "bg-red-500/10 text-red-500 border-red-500/30";
    }
  };

  const getShiftIcon = (shift: string) => {
    switch (shift) {
      case "improving": return "↑";
      case "declining": return "↓";
      default: return "→";
    }
  };

  return (
    <div className="space-y-6" role="region" aria-label="Token analyzer">
      {/* Search Form */}
      <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold">AI-Powered Token Analysis</h2>
            <p className="text-xs text-muted-foreground">Real-time data from X, news, and web sources</p>
          </div>
        </div>
        <form onSubmit={handleSearch} className="flex gap-2" aria-label="Token search form">
          <div className="flex-1">
            <Label htmlFor="token-search" className="sr-only">Token address or symbol</Label>
            <Input
              id="token-search"
              placeholder="Enter token address or symbol (e.g., SOL, ETH, 0x...)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-describedby="search-desc"
              className="bg-background/50"
            />
            <p id="search-desc" className="sr-only">Search for a token by its contract address or symbol</p>
          </div>
          <Button 
            type="submit" 
            disabled={loading}
            aria-busy={loading}
            className="bg-accent hover:bg-accent/90"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <>
                <Search className="w-4 h-4 mr-2" aria-hidden="true" />
                <span>Analyze</span>
              </>
            )}
          </Button>
        </form>
      </Card>

      {/* Loading State */}
      {loading && (
        <div className="space-y-6" role="status" aria-label="Loading token data">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-accent animate-spin" />
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-2">Analyzing Token</h3>
              <p className="text-sm text-muted-foreground">
                Gathering real-time data from X, news sources, and the web...
              </p>
            </div>
          </Card>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <Card className="p-8 bg-destructive/10 border-destructive/30">
          <div className="flex flex-col items-center text-center gap-4">
            <AlertCircle className="w-12 h-12 text-destructive" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-lg mb-1">Analysis Failed</h3>
              <p className="text-sm text-muted-foreground mb-4">{error.message}</p>
            </div>
            <Button onClick={retry} variant="outline" className="gap-2">
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              Try Again
            </Button>
          </div>
        </Card>
      )}

      {/* Analysis Data */}
      {analysisData && !loading && !error && (
        <>
          {/* Token Overview */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold">{analysisData.token.symbol}</h2>
                  {analysisData.token.identified && (
                    <Badge className="bg-green-500/10 text-green-500 border-green-500/30">Identified</Badge>
                  )}
                </div>
                <p className="text-muted-foreground">{analysisData.token.name}</p>
              </div>
              <div className="text-right">
                <div className={`flex items-center gap-2 ${getSentimentColor(analysisData.market_analysis.overall_sentiment)}`}>
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-xl font-bold capitalize">{analysisData.market_analysis.overall_sentiment}</span>
                </div>
                <Badge className={`mt-2 ${getConfidenceBadge(analysisData.market_analysis.confidence)}`}>
                  {analysisData.market_analysis.confidence} confidence
                </Badge>
              </div>
            </div>

            {/* Community Buzz */}
            <div className="grid grid-cols-3 gap-4 p-4 rounded-lg bg-background/50">
              <div className="text-center">
                <div className="text-lg font-bold text-primary capitalize">
                  {analysisData.community_buzz.discussion_volume}
                </div>
                <div className="text-xs text-muted-foreground">Discussion Volume</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold">
                  {getShiftIcon(analysisData.community_buzz.sentiment_shift)}
                  <span className="ml-1 capitalize">{analysisData.community_buzz.sentiment_shift}</span>
                </div>
                <div className="text-xs text-muted-foreground">Sentiment Trend</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-accent">
                  {analysisData.community_buzz.primary_topics.length}
                </div>
                <div className="text-xs text-muted-foreground">Trending Topics</div>
              </div>
            </div>

            {/* Primary Topics */}
            {analysisData.community_buzz.primary_topics.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {analysisData.community_buzz.primary_topics.map((topic, i) => (
                  <Badge key={i} variant="outline" className="text-xs">
                    {topic}
                  </Badge>
                ))}
              </div>
            )}
          </Card>

          {/* Market Analysis */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Key Drivers */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <h3 className="font-semibold text-lg">Key Drivers</h3>
              </div>
              <ul className="space-y-2">
                {analysisData.market_analysis.key_drivers.map((driver, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                    {driver}
                  </li>
                ))}
                {analysisData.market_analysis.key_drivers.length === 0 && (
                  <li className="text-sm text-muted-foreground">No key drivers identified</li>
                )}
              </ul>
            </Card>

            {/* Risk Signals */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-red-500" />
                </div>
                <h3 className="font-semibold text-lg">Risk Signals</h3>
              </div>
              <ul className="space-y-2">
                {analysisData.market_analysis.risk_signals.map((risk, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                    {risk}
                  </li>
                ))}
                {analysisData.market_analysis.risk_signals.length === 0 && (
                  <li className="text-sm text-muted-foreground">No risk signals identified</li>
                )}
              </ul>
            </Card>

            {/* Opportunity Signals */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-semibold text-lg">Opportunity Signals</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {analysisData.market_analysis.opportunity_signals.map((opp, i) => (
                  <div key={i} className="text-sm flex items-start gap-2 p-3 rounded-lg bg-background/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    {opp}
                  </div>
                ))}
                {analysisData.market_analysis.opportunity_signals.length === 0 && (
                  <div className="text-sm text-muted-foreground">No opportunities identified</div>
                )}
              </div>
            </Card>
          </div>

          {/* Social Intelligence */}
          <SocialIntelligence
            sentiment={analysisData.x_analysis.sentiment}
            sentimentScore={analysisData.x_analysis.sentiment_score}
            volume={analysisData.x_analysis.volume}
            mentions={analysisData.x_analysis.recent_mentions}
            influencers={analysisData.x_analysis.influencer_mentions}
            hashtags={analysisData.x_analysis.trending_hashtags}
            narratives={analysisData.x_analysis.key_narratives}
          />

          {/* Token News */}
          <TokenNews articles={analysisData.news} />

          {/* Citations */}
          {analysisData.citations && analysisData.citations.length > 0 && (
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <h3 className="font-semibold text-lg mb-2">Sources</h3>
              <CitationDisplay citations={analysisData.citations} />
            </Card>
          )}

          {/* Analysis Timestamp */}
          <p className="text-xs text-center text-muted-foreground">
            Analysis generated at {new Date(analysisData.analyzed_at).toLocaleString()}
          </p>
        </>
      )}

      {/* Empty State */}
      {!analysisData && !loading && !error && (
        <Card 
          className="p-12 text-center bg-card/50 backdrop-blur-sm border-primary/20"
          role="status"
        >
          <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" aria-hidden="true" />
          <h3 className="font-semibold text-lg mb-2">Ready to Analyze</h3>
          <p className="text-muted-foreground mb-2">
            Enter a token address or symbol above to get real-time insights
          </p>
          <p className="text-xs text-muted-foreground">
            Powered by xAI Grok with live data from X, news, and web sources
          </p>
        </Card>
      )}
    </div>
  );
};
