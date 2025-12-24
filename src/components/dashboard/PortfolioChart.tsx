import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

interface PortfolioChartProps {
  userId?: string;
}

type TimeRange = "24h" | "7d" | "30d" | "90d" | "1y";

// Generate mock portfolio data based on time range
const generatePortfolioData = (range: TimeRange) => {
  const now = new Date();
  const points: { time: string; value: number; profit: number }[] = [];
  
  const config = {
    "24h": { count: 24, interval: 1, format: (d: Date) => d.getHours() + ":00" },
    "7d": { count: 7, interval: 24, format: (d: Date) => d.toLocaleDateString("en-US", { weekday: "short" }) },
    "30d": { count: 30, interval: 24, format: (d: Date) => d.getDate().toString() },
    "90d": { count: 12, interval: 168, format: (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) },
    "1y": { count: 12, interval: 730, format: (d: Date) => d.toLocaleDateString("en-US", { month: "short" }) },
  };

  const { count, interval, format } = config[range];
  let baseValue = 10000;

  for (let i = count - 1; i >= 0; i--) {
    const date = new Date(now.getTime() - i * interval * 3600 * 1000);
    // Random walk with upward bias
    const change = (Math.random() - 0.45) * 500;
    baseValue = Math.max(5000, baseValue + change);
    points.push({
      time: format(date),
      value: Math.round(baseValue),
      profit: Math.round((baseValue - 10000) / 100),
    });
  }

  return points;
};

export const PortfolioChart = ({ userId }: PortfolioChartProps) => {
  const [timeRange, setTimeRange] = useState<TimeRange>("7d");
  const [data, setData] = useState(generatePortfolioData("7d"));
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    setData(generatePortfolioData(timeRange));
  }, [timeRange]);

  // Simulate real-time updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev];
        const lastPoint = newData[newData.length - 1];
        const change = (Math.random() - 0.45) * 100;
        newData[newData.length - 1] = {
          ...lastPoint,
          value: Math.round(lastPoint.value + change),
          profit: Math.round((lastPoint.value + change - 10000) / 100),
        };
        return newData;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const currentValue = data[data.length - 1]?.value || 0;
  const startValue = data[0]?.value || 0;
  const percentChange = ((currentValue - startValue) / startValue) * 100;
  const isPositive = percentChange >= 0;

  const timeRanges: TimeRange[] = ["24h", "7d", "30d", "90d", "1y"];

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                Portfolio Performance
                {isLive && (
                  <Badge variant="outline" className="bg-success/10 text-success border-success/30">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse mr-1" />
                    Live
                  </Badge>
                )}
              </CardTitle>
              <CardDescription className="flex items-center gap-2 mt-1">
                <span className="text-2xl font-bold text-foreground">
                  ${currentValue.toLocaleString()}
                </span>
                <span
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium",
                    isPositive ? "text-success" : "text-destructive"
                  )}
                >
                  {isPositive ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {isPositive ? "+" : ""}
                  {percentChange.toFixed(2)}%
                </span>
              </CardDescription>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1">
            {timeRanges.map((range) => (
              <Button
                key={range}
                variant={timeRange === range ? "secondary" : "ghost"}
                size="sm"
                className={cn(
                  "h-7 px-3 text-xs",
                  timeRange === range && "bg-secondary text-secondary-foreground"
                )}
                onClick={() => setTimeRange(range)}
              >
                {range}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor={isPositive ? "hsl(var(--success))" : "hsl(var(--destructive))"}
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor={isPositive ? "hsl(var(--success))" : "hsl(var(--destructive))"}
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
                opacity={0.3}
              />
              <XAxis
                dataKey="time"
                stroke="hsl(var(--muted-foreground))"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                domain={["dataMin - 500", "dataMax + 500"]}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
                        <p className="text-sm text-muted-foreground mb-1">{label}</p>
                        <p className="text-lg font-bold text-foreground">
                          ${payload[0].value?.toLocaleString()}
                        </p>
                        <p
                          className={cn(
                            "text-xs",
                            (payload[0].payload?.profit || 0) >= 0
                              ? "text-success"
                              : "text-destructive"
                          )}
                        >
                          {(payload[0].payload?.profit || 0) >= 0 ? "+" : ""}
                          {payload[0].payload?.profit}% from start
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={isPositive ? "hsl(var(--success))" : "hsl(var(--destructive))"}
                strokeWidth={2}
                fill="url(#portfolioGradient)"
                animationDuration={1000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
