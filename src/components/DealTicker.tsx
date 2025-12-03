import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { TrendingUp, ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Deal {
  id: string;
  deal_type: string;
  amount: number;
  roi_percentage: number | null;
  token_symbol: string | null;
  exit_date: string | null;
  created_at: string;
}

export const DealTicker = () => {
  const [deals, setDeals] = useState<Deal[]>([]);

  useEffect(() => {
    const fetchDeals = async () => {
      const { data } = await supabase
        .from("deal_ticker")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(10);
      if (data) setDeals(data);
    };

    fetchDeals();

    const channel = supabase
      .channel("deal-ticker-changes")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "deal_ticker",
        },
        fetchDeals
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (deals.length === 0) return null;

  const formatAmount = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    }
    return `$${(amount / 1000).toFixed(0)}K`;
  };

  const getROIColor = (roi: number) => {
    if (roi >= 500) return "text-secondary";
    if (roi >= 200) return "text-success";
    return "text-primary";
  };

  return (
    <section className="relative py-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-success/5 via-transparent to-success/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--success)/0.08),transparent_70%)]" />
      
      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-success/10 border border-success/20">
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                Recent Exits
                <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4 border-success/30 text-success">
                  LIVE
                </Badge>
              </h3>
              <p className="text-xs text-muted-foreground">Successful portfolio exits</p>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground">
            <Sparkles className="w-3 h-3 text-secondary" />
            <span>{deals.length} recent deals</span>
          </div>
        </div>

        {/* Ticker */}
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          
          {/* Scrolling container */}
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {deals.map((deal, index) => (
              <div
                key={deal.id}
                className={cn(
                  "group flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded-xl",
                  "bg-card/60 backdrop-blur-sm border border-border/50",
                  "hover:border-success/30 hover:bg-card/80 transition-all duration-300",
                  "animate-fade-in"
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Token/Deal info */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-success/20 to-success/5 flex items-center justify-center border border-success/20">
                    <span className="text-xs font-bold text-success">
                      {(deal.token_symbol || deal.deal_type).slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground group-hover:text-success transition-colors">
                      {deal.token_symbol || deal.deal_type}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatAmount(deal.amount)}
                    </p>
                  </div>
                </div>

                {/* ROI */}
                {deal.roi_percentage && (
                  <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-success/10 border border-success/20">
                    <ArrowUpRight className={cn("w-3 h-3", getROIColor(deal.roi_percentage))} />
                    <span className={cn("text-sm font-bold", getROIColor(deal.roi_percentage))}>
                      +{deal.roi_percentage}%
                    </span>
                  </div>
                )}

                {/* Time */}
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span className="whitespace-nowrap">
                    {formatDistanceToNow(new Date(deal.exit_date || deal.created_at), {
                      addSuffix: true,
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
