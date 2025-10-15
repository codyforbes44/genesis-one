import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { TrendingUp, DollarSign, Activity, Users } from "lucide-react";

interface Metric {
  metric_name: string;
  metric_value: string;
  display_order: number;
}

const iconMap = {
  total_aum: DollarSign,
  monthly_return: TrendingUp,
  active_deals: Activity,
  member_count: Users,
};

export const LiveMetricsTicker = () => {
  const [metrics, setMetrics] = useState<Metric[]>([]);

  useEffect(() => {
    const fetchMetrics = async () => {
      const { data } = await supabase
        .from("live_metrics")
        .select("*")
        .order("display_order");
      if (data) setMetrics(data);
    };

    fetchMetrics();

    const channel = supabase
      .channel("live-metrics-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "live_metrics",
        },
        fetchMetrics
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="border-b border-border/40 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4">
          {metrics.map((metric) => {
            const Icon = iconMap[metric.metric_name as keyof typeof iconMap] || Activity;
            return (
              <div key={metric.metric_name} className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    {metric.metric_name.replace(/_/g, " ")}
                  </p>
                  <p className="text-lg font-bold text-foreground">{metric.metric_value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
