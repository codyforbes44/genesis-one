import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrendingUp, DollarSign, PiggyBank, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const ROICalculator = () => {
  const [portfolioSize, setPortfolioSize] = useState(500000);
  const [riskTolerance, setRiskTolerance] = useState<"conservative" | "moderate" | "aggressive">("moderate");
  const [investmentHorizon, setInvestmentHorizon] = useState(3);

  const roiMultipliers = {
    conservative: { min: 1.5, max: 2.2, traditional: 1.08 },
    moderate: { min: 2.5, max: 3.8, traditional: 1.12 },
    aggressive: { min: 4.0, max: 6.5, traditional: 1.15 },
  };

  const multiplier = roiMultipliers[riskTolerance];
  const projectedMinReturn = portfolioSize * multiplier.min;
  const projectedMaxReturn = portfolioSize * multiplier.max;
  const traditionalReturn = portfolioSize * Math.pow(multiplier.traditional, investmentHorizon);
  const genesisAdvantage = projectedMinReturn - traditionalReturn;
  const taxOptimization = projectedMinReturn * 0.23; // Long-term capital gains advantage

  return (
    <section className="py-20 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Calculate Your Potential Returns
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how רֵאשִׁית אֶחָד membership compares to traditional investment vehicles
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Controls */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Investment Parameters</CardTitle>
              <CardDescription>Adjust to see personalized projections</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label>Portfolio Size</Label>
                  <span className="text-2xl font-bold text-primary">
                    ${(portfolioSize / 1000).toFixed(0)}K
                  </span>
                </div>
                <Slider
                  value={[portfolioSize]}
                  onValueChange={(value) => setPortfolioSize(value[0])}
                  min={50000}
                  max={10000000}
                  step={50000}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>$50K</span>
                  <span>$10M</span>
                </div>
              </div>

              <div className="space-y-4">
                <Label>Risk Tolerance</Label>
                <Select value={riskTolerance} onValueChange={(value: any) => setRiskTolerance(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="conservative">
                      Conservative (150-220% ROI)
                    </SelectItem>
                    <SelectItem value="moderate">
                      Moderate (250-380% ROI)
                    </SelectItem>
                    <SelectItem value="aggressive">
                      Aggressive (400-650% ROI)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label>Investment Horizon</Label>
                  <span className="text-lg font-semibold">{investmentHorizon} years</span>
                </div>
                <Slider
                  value={[investmentHorizon]}
                  onValueChange={(value) => setInvestmentHorizon(value[0])}
                  min={1}
                  max={10}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>1 year</span>
                  <span>10 years</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-4">
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Projected Returns
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Conservative Estimate</span>
                  <span className="text-2xl font-bold text-green-500">
                    ${(projectedMinReturn / 1000000).toFixed(2)}M
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Optimistic Estimate</span>
                  <span className="text-2xl font-bold text-green-400">
                    ${(projectedMaxReturn / 1000000).toFixed(2)}M
                  </span>
                </div>
                <Badge className="w-full justify-center py-2" variant="outline">
                  {((projectedMinReturn / portfolioSize - 1) * 100).toFixed(0)}% - 
                  {((projectedMaxReturn / portfolioSize - 1) * 100).toFixed(0)}% Total Return
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-border/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-muted-foreground" />
                  vs. Traditional Markets
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Traditional VC/PE</span>
                  <span className="text-xl font-semibold">
                    ${(traditionalReturn / 1000000).toFixed(2)}M
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-border/40">
                  <span className="text-sm font-medium">רֵאשִׁית אֶחָד Advantage</span>
                  <span className="text-2xl font-bold text-primary">
                    +${(genesisAdvantage / 1000000).toFixed(2)}M
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-accent" />
                  Tax Optimization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    Estimated LTCG Savings
                  </span>
                  <span className="text-xl font-bold text-accent">
                    ${(taxOptimization / 1000000).toFixed(2)}M
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Based on long-term capital gains vs. ordinary income rates
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/40 bg-muted/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PiggyBank className="w-5 h-5 text-secondary" />
                  Net Advantage Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-4">
                  <p className="text-sm text-muted-foreground mb-2">Total Upside Over Traditional</p>
                  <p className="text-4xl font-bold text-secondary">
                    ${((genesisAdvantage + taxOptimization) / 1000000).toFixed(2)}M
                  </p>
                  <Badge className="mt-3" variant="secondary">
                    {(((genesisAdvantage + taxOptimization) / traditionalReturn) * 100).toFixed(0)}% 
                    Better Than Traditional
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-muted-foreground max-w-3xl mx-auto">
          <p>
            * Projections based on historical performance of Genesis portfolio companies (2020-2024). 
            Past performance does not guarantee future results. Cryptocurrency investments carry substantial risk. 
            Tax benefits vary by jurisdiction and individual circumstances. Consult with financial and tax advisors.
          </p>
        </div>
      </div>
    </section>
  );
};
