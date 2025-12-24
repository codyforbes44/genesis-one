import { Trophy, Zap, Users, DollarSign, TrendingUp, Wallet } from "lucide-react";
import { AnimatedStatCard } from "./AnimatedStatCard";

interface QuickStatsProps {
  rewards: {
    level?: number;
    points?: number;
    referral_count?: number;
    total_earned?: number;
  } | null;
  portfolioValue?: number;
  monthlyGain?: number;
}

export const QuickStats = ({ rewards, portfolioValue = 0, monthlyGain = 0 }: QuickStatsProps) => {
  const stats = [
    {
      title: "Level",
      value: rewards?.level || 1,
      icon: Trophy,
      colorScheme: "primary" as const,
      trend: { value: 12, isPositive: true },
    },
    {
      title: "Points",
      value: rewards?.points || 0,
      icon: Zap,
      colorScheme: "secondary" as const,
      suffix: " pts",
    },
    {
      title: "Referrals",
      value: rewards?.referral_count || 0,
      icon: Users,
      colorScheme: "accent" as const,
    },
    {
      title: "Total Earned",
      value: rewards?.total_earned || 0,
      prefix: "$",
      icon: DollarSign,
      colorScheme: "success" as const,
      trend: { value: 8.5, isPositive: true },
    },
  ];

  return (
    <section aria-labelledby="stats-heading" className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <h2 id="stats-heading" className="sr-only">Account Statistics</h2>
      {stats.map((stat, index) => (
        <AnimatedStatCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          prefix={stat.prefix}
          suffix={stat.suffix}
          icon={stat.icon}
          colorScheme={stat.colorScheme}
          trend={stat.trend}
          delay={index * 100}
        />
      ))}
    </section>
  );
};
