import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { TrendingUp, DollarSign } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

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

  return (
    <div className="border-y border-border/40 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 py-3">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Recent Exits</h3>
        </div>
        <div className="flex gap-6 overflow-x-auto scrollbar-hide">
          {deals.map((deal) => (
            <div key={deal.id} className="flex items-center gap-3 min-w-fit py-1">
              <DollarSign className="w-4 h-4 text-muted-foreground" />
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">
                  {deal.token_symbol || deal.deal_type}
                </span>
                <span className="text-xs text-muted-foreground">
                  ${(deal.amount / 1000000).toFixed(1)}M
                </span>
                {deal.roi_percentage && (
                  <span className="text-xs font-semibold text-green-500">
                    +{deal.roi_percentage}%
                  </span>
                )}
                <span className="text-xs text-muted-foreground">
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
  );
};
