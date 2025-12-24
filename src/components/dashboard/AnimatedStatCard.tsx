import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnimatedStatCardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  colorScheme?: "primary" | "secondary" | "accent" | "success";
  delay?: number;
}

export const AnimatedStatCard = ({
  title,
  value,
  prefix = "",
  suffix = "",
  icon: Icon,
  trend,
  colorScheme = "primary",
  delay = 0,
}: AnimatedStatCardProps) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const colorClasses = {
    primary: {
      gradient: "from-primary/10 to-primary/5",
      border: "border-primary/20 hover:border-primary/40",
      text: "text-primary",
      icon: "text-primary",
      glow: "group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)]",
    },
    secondary: {
      gradient: "from-secondary/10 to-secondary/5",
      border: "border-secondary/20 hover:border-secondary/40",
      text: "text-secondary",
      icon: "text-secondary",
      glow: "group-hover:shadow-[0_0_30px_hsl(var(--secondary)/0.3)]",
    },
    accent: {
      gradient: "from-accent/10 to-accent/5",
      border: "border-accent/20 hover:border-accent/40",
      text: "text-accent",
      icon: "text-accent",
      glow: "group-hover:shadow-[0_0_30px_hsl(var(--accent)/0.3)]",
    },
    success: {
      gradient: "from-success/10 to-success/5",
      border: "border-success/20 hover:border-success/40",
      text: "text-success",
      icon: "text-success",
      glow: "group-hover:shadow-[0_0_30px_hsl(var(--success)/0.3)]",
    },
  };

  const colors = colorClasses[colorScheme];

  // Intersection Observer for visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  // Count-up animation
  useEffect(() => {
    if (!isVisible) return;

    const duration = 1500;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = value / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        // Easing function for smooth animation
        const progress = currentStep / steps;
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setDisplayValue(Math.round(value * easeOutQuart));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [value, isVisible]);

  const formatValue = (val: number) => {
    if (val >= 1000000) {
      return (val / 1000000).toFixed(1) + "M";
    }
    if (val >= 1000) {
      return (val / 1000).toFixed(1) + "K";
    }
    return val.toLocaleString();
  };

  return (
    <Card
      ref={cardRef}
      className={cn(
        "group relative overflow-hidden bg-gradient-to-br transition-all duration-500",
        colors.gradient,
        colors.border,
        colors.glow,
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      )}
    >
      {/* Animated background shimmer */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 shimmer" />
      </div>

      <CardHeader className="pb-2 relative z-10">
        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
          {title}
          <Icon
            className={cn(
              "w-5 h-5 transition-transform duration-300 group-hover:scale-110",
              colors.icon
            )}
            aria-hidden="true"
          />
        </CardTitle>
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="flex items-baseline gap-2">
          <span
            className={cn(
              "text-2xl md:text-3xl font-bold tabular-nums transition-colors duration-300",
              colors.text
            )}
            aria-label={`${prefix}${value}${suffix}`}
          >
            {prefix}
            {formatValue(displayValue)}
            {suffix}
          </span>
        </div>

        {trend && (
          <div className="flex items-center gap-1 mt-2">
            <span
              className={cn(
                "text-xs font-medium",
                trend.isPositive ? "text-success" : "text-destructive"
              )}
            >
              {trend.isPositive ? "+" : "-"}
              {trend.value}%
            </span>
            <span className="text-xs text-muted-foreground">vs last month</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
