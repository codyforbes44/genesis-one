import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { supabase } from "@/integrations/supabase/client";
import {
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCcw,
  Rocket,
  Bot,
  Gift,
  Users,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

interface ActivityItem {
  id: string;
  type: "send" | "receive" | "swap" | "launch" | "bot_trade" | "reward" | "referral";
  amount: number;
  token_symbol?: string;
  created_at: string;
  status: string;
  description?: string;
}

interface ActivityFeedProps {
  userId: string;
  limit?: number;
}

const typeConfig = {
  send: {
    icon: ArrowUpRight,
    label: "Sent",
    color: "text-destructive",
    bgColor: "bg-destructive/10",
  },
  receive: {
    icon: ArrowDownLeft,
    label: "Received",
    color: "text-success",
    bgColor: "bg-success/10",
  },
  swap: {
    icon: RefreshCcw,
    label: "Swapped",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  launch: {
    icon: Rocket,
    label: "Launched",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  bot_trade: {
    icon: Bot,
    label: "Bot Trade",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  reward: {
    icon: Gift,
    label: "Reward",
    color: "text-success",
    bgColor: "bg-success/10",
  },
  referral: {
    icon: Users,
    label: "Referral",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
};

export const ActivityFeed = ({ userId, limit = 10 }: ActivityFeedProps) => {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchActivities = async () => {
    try {
      const { data, error } = await supabase
        .from("wallet_transactions")
        .select("id, transaction_type, amount, token_symbol, created_at, status")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(limit);

      if (error) throw error;

      const mapped = (data || []).map((tx) => ({
        id: tx.id,
        type: tx.transaction_type as ActivityItem["type"],
        amount: tx.amount,
        token_symbol: tx.token_symbol,
        created_at: tx.created_at,
        status: tx.status,
      }));

      setActivities(mapped);
    } catch (error) {
      console.error("Error fetching activities:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();

    // Real-time subscription for new transactions
    const channel = supabase
      .channel("activity-feed")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "wallet_transactions",
          filter: `user_id=eq.${userId}`,
        },
        () => {
          fetchActivities();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, limit]);

  const formatAmount = (amount: number, symbol?: string) => {
    const formatted = amount >= 1000 
      ? (amount / 1000).toFixed(2) + "K" 
      : amount.toFixed(2);
    return symbol ? `${formatted} ${symbol}` : `$${formatted}`;
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Recent Activity
            </CardTitle>
            <CardDescription>Your latest transactions and events</CardDescription>
          </div>
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse mr-1" />
            Live
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] pr-4">
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 animate-pulse">
                  <div className="w-10 h-10 rounded-full bg-muted" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                  </div>
                  <div className="h-4 bg-muted rounded w-16" />
                </div>
              ))}
            </div>
          ) : activities.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Activity className="w-12 h-12 text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">No recent activity</p>
              <p className="text-sm text-muted-foreground/70">
                Your transactions will appear here
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {activities.map((activity, index) => {
                const config = typeConfig[activity.type];
                const Icon = config.icon;

                return (
                  <div
                    key={activity.id}
                    className={cn(
                      "flex items-center gap-4 p-3 rounded-lg bg-card/50 border border-border/50",
                      "hover:bg-muted/30 transition-all duration-200",
                      "animate-fade-in"
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center",
                        config.bgColor
                      )}
                    >
                      <Icon className={cn("w-5 h-5", config.color)} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-sm truncate">
                          {config.label}
                        </p>
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs",
                            activity.status === "completed"
                              ? "bg-success/10 text-success border-success/30"
                              : activity.status === "pending"
                              ? "bg-secondary/10 text-secondary border-secondary/30"
                              : "bg-destructive/10 text-destructive border-destructive/30"
                          )}
                        >
                          {activity.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(activity.created_at), {
                          addSuffix: true,
                        })}
                      </p>
                    </div>

                    <div className="text-right">
                      <p
                        className={cn(
                          "font-medium text-sm tabular-nums",
                          activity.type === "receive" || activity.type === "reward"
                            ? "text-success"
                            : activity.type === "send"
                            ? "text-destructive"
                            : "text-foreground"
                        )}
                      >
                        {activity.type === "receive" || activity.type === "reward" ? "+" : ""}
                        {formatAmount(activity.amount, activity.token_symbol || undefined)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
