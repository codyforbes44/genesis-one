import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ShieldCheck } from "lucide-react";

interface ComplianceBadge {
  id: string;
  badge_name: string;
  badge_type: string;
  description: string | null;
  verification_url: string | null;
}

export const ComplianceBadges = () => {
  const [badges, setBadges] = useState<ComplianceBadge[]>([]);

  useEffect(() => {
    const fetchBadges = async () => {
      const { data } = await supabase
        .from("compliance_badges")
        .select("*")
        .eq("is_active", true)
        .order("display_order");
      if (data) setBadges(data);
    };

    fetchBadges();
  }, []);

  if (badges.length === 0) return null;

  return (
    <div className="py-8 border-t border-border/40">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="w-4 h-4" />
            <span>Regulatory Compliance & Security Certifications</span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <TooltipProvider>
              {badges.map((badge) => (
                <Tooltip key={badge.id}>
                  <TooltipTrigger asChild>
                    <Badge
                      variant="outline"
                      className="px-4 py-2 cursor-help hover:bg-primary/10 transition-colors"
                    >
                      {badge.badge_name}
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">{badge.description}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </TooltipProvider>
          </div>
        </div>
      </div>
    </div>
  );
};
