import { useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Coins } from "lucide-react";

// Generate emission data for all halvings
const generateEmissionData = () => {
  const data = [];
  let cumulativeSupply = 0;
  let reward = 50;
  const blocksPerHalving = 210000;
  const secondsPerBlock = 10;
  const secondsPerYear = 31557600;
  
  for (let halving = 0; halving <= 20; halving++) {
    const epochSupply = blocksPerHalving * reward;
    cumulativeSupply += epochSupply;
    
    // Calculate approximate year
    const totalBlocks = (halving + 1) * blocksPerHalving;
    const yearApprox = (totalBlocks * secondsPerBlock) / secondsPerYear;
    
    data.push({
      halving,
      reward: reward,
      epochSupply: epochSupply,
      cumulativeSupply: Math.min(cumulativeSupply, 21000000),
      year: yearApprox.toFixed(2),
      percentMined: ((cumulativeSupply / 21000000) * 100).toFixed(1),
    });
    
    reward = reward / 2;
  }
  
  return data;
};

// Generate monthly supply data for first 4 years
const generateSupplyGrowthData = () => {
  const data = [];
  let cumulativeSupply = 0;
  let reward = 50;
  const blocksPerHalving = 210000;
  const secondsPerBlock = 10;
  const blocksPerMonth = (30.44 * 24 * 60 * 60) / secondsPerBlock; // ~263,000 blocks/month
  
  let currentHalving = 0;
  let blocksInCurrentHalving = 0;
  
  for (let month = 0; month <= 48; month++) {
    const blocksThisMonth = blocksPerMonth;
    let blocksRemaining = blocksThisMonth;
    let supplyThisMonth = 0;
    
    while (blocksRemaining > 0) {
      const blocksUntilNextHalving = blocksPerHalving - blocksInCurrentHalving;
      const blocksToMine = Math.min(blocksRemaining, blocksUntilNextHalving);
      
      supplyThisMonth += blocksToMine * reward;
      blocksInCurrentHalving += blocksToMine;
      blocksRemaining -= blocksToMine;
      
      if (blocksInCurrentHalving >= blocksPerHalving) {
        blocksInCurrentHalving = 0;
        currentHalving++;
        reward = reward / 2;
      }
    }
    
    cumulativeSupply += supplyThisMonth;
    
    data.push({
      month,
      year: (month / 12).toFixed(1),
      supply: Math.min(cumulativeSupply, 21000000),
      supplyMillions: (Math.min(cumulativeSupply, 21000000) / 1000000).toFixed(2),
      newSupply: supplyThisMonth,
    });
  }
  
  return data;
};

// Memoize data generation at module level to prevent recalculation
const emissionData = generateEmissionData();
const supplyGrowthData = generateSupplyGrowthData();

const CustomTooltip = ({ active, payload, label, type }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    
    if (type === "emission") {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground mb-2">Halving {data.halving}</p>
          <div className="space-y-1 text-xs">
            <p className="text-muted-foreground">
              Block Reward: <span className="text-primary font-mono">{data.reward.toFixed(8)} GEN1</span>
            </p>
            <p className="text-muted-foreground">
              Epoch Supply: <span className="text-accent font-mono">{data.epochSupply.toLocaleString()} GEN1</span>
            </p>
            <p className="text-muted-foreground">
              Cumulative: <span className="text-secondary font-mono">{data.cumulativeSupply.toLocaleString()} GEN1</span>
            </p>
            <p className="text-muted-foreground">
              % Mined: <span className="text-green-500 font-mono">{data.percentMined}%</span>
            </p>
          </div>
        </div>
      );
    }
    
    if (type === "supply") {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground mb-2">Month {data.month} (~Year {data.year})</p>
          <div className="space-y-1 text-xs">
            <p className="text-muted-foreground">
              Total Supply: <span className="text-primary font-mono">{data.supply.toLocaleString()} GEN1</span>
            </p>
            <p className="text-muted-foreground">
              New This Month: <span className="text-accent font-mono">{Math.round(data.newSupply).toLocaleString()} GEN1</span>
            </p>
            <p className="text-muted-foreground">
              Progress: <span className="text-green-500 font-mono">{((data.supply / 21000000) * 100).toFixed(1)}%</span>
            </p>
          </div>
        </div>
      );
    }
  }
  return null;
};

export function TokenomicsCharts() {
  const [activeTab, setActiveTab] = useState("supply");

  return (
    <div className="mt-8">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="supply" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Supply Growth
          </TabsTrigger>
          <TabsTrigger value="emission" className="flex items-center gap-2">
            <Coins className="w-4 h-4" />
            Block Rewards
          </TabsTrigger>
        </TabsList>

        <TabsContent value="supply" className="mt-0">
          <div className="p-4 bg-card/30 border border-border/50 rounded-lg">
            <div className="mb-4">
              <h4 className="font-medium text-sm">Cumulative Supply Over Time</h4>
              <p className="text-xs text-muted-foreground">First 4 years of emission (monthly)</p>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={supplyGrowthData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="supplyGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                    tickLine={{ stroke: "hsl(var(--border))" }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                    tickFormatter={(value) => `M${value}`}
                  />
                  <YAxis
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                    tickLine={{ stroke: "hsl(var(--border))" }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                    tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
                    domain={[0, 21000000]}
                  />
                  <Tooltip content={<CustomTooltip type="supply" />} />
                  <ReferenceLine
                    y={21000000}
                    stroke="hsl(var(--accent))"
                    strokeDasharray="5 5"
                    label={{ value: "21M Cap", fill: "hsl(var(--accent))", fontSize: 10, position: "right" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="supply"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fill="url(#supplyGradient)"
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 justify-center text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span>Cumulative Supply</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-accent" style={{ borderStyle: "dashed" }} />
                <span>21M Hard Cap</span>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="emission" className="mt-0">
          <div className="p-4 bg-card/30 border border-border/50 rounded-lg">
            <div className="mb-4">
              <h4 className="font-medium text-sm">Block Reward Per Halving</h4>
              <p className="text-xs text-muted-foreground">Rewards halve every 210,000 blocks (~24 days)</p>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={emissionData.slice(0, 12)} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                  <XAxis
                    dataKey="halving"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                    tickLine={{ stroke: "hsl(var(--border))" }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                    label={{ value: "Halving #", position: "bottom", offset: -5, fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                  />
                  <YAxis
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                    tickLine={{ stroke: "hsl(var(--border))" }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                    tickFormatter={(value) => value >= 1 ? `${value}` : value.toFixed(2)}
                    scale="log"
                    domain={[0.01, 100]}
                  />
                  <Tooltip content={<CustomTooltip type="emission" />} />
                  <Line
                    type="stepAfter"
                    dataKey="reward"
                    stroke="hsl(var(--accent))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--accent))", strokeWidth: 0, r: 4 }}
                    activeDot={{ r: 6, fill: "hsl(var(--accent))" }}
                    animationDuration={1500}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="p-2 bg-card/50 rounded border border-border/30">
                <div className="text-lg font-bold text-primary">50</div>
                <div className="text-xs text-muted-foreground">Initial Reward</div>
              </div>
              <div className="p-2 bg-card/50 rounded border border-border/30">
                <div className="text-lg font-bold text-accent">210K</div>
                <div className="text-xs text-muted-foreground">Blocks/Halving</div>
              </div>
              <div className="p-2 bg-card/50 rounded border border-border/30">
                <div className="text-lg font-bold text-secondary">~24d</div>
                <div className="text-xs text-muted-foreground">Per Epoch</div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
