import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle } from "lucide-react";
import { ApplicationStage1 } from "./ApplicationStage1";
import { ApplicationStage2 } from "./ApplicationStage2";
import { ApplicationStage3 } from "./ApplicationStage3";
import { ApplicationStage4 } from "./ApplicationStage4";

export const MultiStepApplication = () => {
  const [currentStage, setCurrentStage] = useState(1);
  const [completedStages, setCompletedStages] = useState<number[]>([]);

  const stages = [
    { number: 1, title: "Basic Information", description: "Tell us about yourself" },
    { number: 2, title: "Portfolio Evidence", description: "Upload verification documents" },
    { number: 3, title: "Video Introduction", description: "Record a brief introduction" },
    { number: 4, title: "Review & Payment", description: "Final review and application fee" },
  ];

  const progressPercentage = (completedStages.length / stages.length) * 100;

  const handleStageComplete = (stage: number) => {
    if (!completedStages.includes(stage)) {
      setCompletedStages([...completedStages, stage]);
    }
    if (stage < 4) {
      setCurrentStage(stage + 1);
    }
  };

  const handleBack = () => {
    if (currentStage > 1) {
      setCurrentStage(currentStage - 1);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Progress Header */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-2xl">Membership Application</CardTitle>
          <CardDescription>
            Complete all stages to submit your application for review
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold">{completedStages.length} of {stages.length} completed</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>

          {/* Stage Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {stages.map((stage) => {
              const isCompleted = completedStages.includes(stage.number);
              const isCurrent = currentStage === stage.number;
              
              return (
                <div
                  key={stage.number}
                  className={`flex items-start gap-3 p-3 rounded-lg border transition-all ${
                    isCurrent
                      ? "border-primary bg-primary/5"
                      : isCompleted
                      ? "border-green-500/40 bg-green-500/5"
                      : "border-border/40"
                  }`}
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : (
                      <Circle className={`w-5 h-5 ${isCurrent ? "text-primary" : "text-muted-foreground"}`} />
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{stage.title}</div>
                    <div className="text-xs text-muted-foreground">{stage.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Current Stage Content */}
      <div>
        {currentStage === 1 && (
          <ApplicationStage1 
            onComplete={() => handleStageComplete(1)} 
          />
        )}
        {currentStage === 2 && (
          <ApplicationStage2 
            onComplete={() => handleStageComplete(2)}
            onBack={handleBack}
          />
        )}
        {currentStage === 3 && (
          <ApplicationStage3 
            onComplete={() => handleStageComplete(3)}
            onBack={handleBack}
          />
        )}
        {currentStage === 4 && (
          <ApplicationStage4 
            onComplete={() => handleStageComplete(4)}
            onBack={handleBack}
          />
        )}
      </div>
    </div>
  );
};
