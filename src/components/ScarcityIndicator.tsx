import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Users, Clock } from "lucide-react";

interface MembershipSlot {
  tier: string;
  total_slots: number;
  filled_slots: number;
  waitlist_count: number;
}

export const ScarcityIndicator = ({ tier }: { tier: string }) => {
  const [slots, setSlots] = useState<MembershipSlot | null>(null);

  useEffect(() => {
    const fetchSlots = async () => {
      const { data } = await supabase
        .from("membership_availability")
        .select("*")
        .eq("tier", tier)
        .single();
      if (data) setSlots(data);
    };

    fetchSlots();

    const channel = supabase
      .channel(`slots-${tier}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "membership_availability",
          filter: `tier=eq.${tier}`,
        },
        fetchSlots
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [tier]);

  if (!slots) return null;

  const remaining = slots.total_slots - slots.filled_slots;
  const percentageFilled = (slots.filled_slots / slots.total_slots) * 100;
  const isLowAvailability = remaining <= slots.total_slots * 0.2;

  return (
    <Card className="p-4 border-primary/20 bg-card/50 backdrop-blur-sm">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Availability</span>
          </div>
          {isLowAvailability && (
            <Badge variant="destructive" className="gap-1">
              <AlertCircle className="w-3 h-3" />
              Limited Slots
            </Badge>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              {remaining} of {slots.total_slots} remaining
            </span>
            <span className="font-semibold">{percentageFilled.toFixed(0)}% filled</span>
          </div>

          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-primary/60 transition-all duration-500"
              style={{ width: `${percentageFilled}%` }}
            />
          </div>
        </div>

        {slots.waitlist_count > 0 && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border/40">
            <Clock className="w-3 h-3" />
            <span>{slots.waitlist_count} on waitlist</span>
          </div>
        )}
      </div>
    </Card>
  );
};
