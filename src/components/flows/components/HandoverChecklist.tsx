import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Checkbox } from "../../ui/checkbox";
import { Progress } from "../../ui/progress";
import { ScrollArea } from "../../ui/scroll-area";
import { Separator } from "../../ui/separator";
import { 
  CheckCircle, 
  Clock, 
  User, 
  Users, 
  AlertTriangle,
  Play,
  Pause
} from "lucide-react";
import { HandoverStep } from "../constants/reassignmentData";
import { calculateHandoverProgress, estimateHandoverTime, formatDuration } from "../utils/reassignmentUtils";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { toAppError } from "../../../types/error";

interface HandoverChecklistProps {
  steps: HandoverStep[];
  onStepToggle: (stepId: string) => void;
  currentTech: string;
  newTech: string;
  className?: string;
}

export function HandoverChecklist({ 
  steps, 
  onStepToggle, 
  currentTech, 
  newTech,
  className = ""
}: HandoverChecklistProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [showOnlyIncomplete, setShowOnlyIncomplete] = useState(false);
  
  const progress = calculateHandoverProgress(steps as any);
  const estimatedTime = estimateHandoverTime(steps as any);
  const completedSteps = steps.filter(step => step.completed).length;
  
  const getAssigneeInfo = (assignedTo: string) => {
    switch (assignedTo) {
      case "current":
        return { name: currentTech, icon: User, color: "blue" };
      case "new":
        return { name: newTech, icon: User, color: "green" };
      case "both":
        return { name: "Both Technicians", icon: Users, color: "purple" };
      default:
        return { name: "Unassigned", icon: User, color: "gray" };
    }
  };

  const filteredSteps = showOnlyIncomplete 
    ? steps.filter(step => !step.completed)
    : steps;

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <Card className={`border border-border/60 shadow-sm ${className}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Handover Checklist
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
              {completedSteps}/{steps.length} completed
            </Badge>
            {estimatedTime > 0 && (
              <Badge variant="outline">
                <Clock className="w-3 h-3 mr-1" />
                {formatDuration(estimatedTime)} remaining
              </Badge>
            )}
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="show-incomplete"
                checked={showOnlyIncomplete}
                onCheckedChange={(checked) => setShowOnlyIncomplete(checked === true)}
              />
              <label 
                htmlFor="show-incomplete" 
                className="text-sm font-medium cursor-pointer"
              >
                Show only incomplete tasks
              </label>
            </div>
            <Button variant="outline" size="sm">
              {progress === 100 ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete Handover
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start Next Task
                </>
              )}
            </Button>
          </div>
          
          <Separator />
          
          <ScrollArea className="h-64">
            <div className="space-y-3">
              {filteredSteps.map((step) => {
                const assigneeInfo = getAssigneeInfo(step.assignedTo);
                const AssigneeIcon = assigneeInfo.icon;
                
                return (
                  <Card 
                    key={step.id} 
                    className={`transition-all ${
                      step.completed 
                        ? 'bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800' 
                        : 'bg-card border-border'
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Checkbox
                          checked={step.completed}
                          onCheckedChange={() => onStepToggle(step.id)}
                          className="mt-1"
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className={`font-medium ${
                              step.completed ? 'text-green-900' : 'text-foreground'
                            }`}>
                              {step.title}
                            </h4>
                            <div className="flex items-center gap-2">
                              {step.required && (
                                <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 text-xs">
                                  Required
                                </Badge>
                              )}
                              <Badge 
                                className={`text-xs bg-${assigneeInfo.color}-100 text-${assigneeInfo.color}-800`}
                              >
                                <AssigneeIcon className="w-3 h-3 mr-1" />
                                {assigneeInfo.name}
                              </Badge>
                            </div>
                          </div>
                          
                          <p className="text-sm text-muted-foreground">
                            {step.description}
                          </p>
                          
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Estimated time: {formatDuration(step.estimatedTime)}</span>
                            {step.completed && (
                              <span className="text-green-600 font-medium">
                                ✓ Completed
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </ScrollArea>
          
          {progress === 100 && (
            <div className="mt-4 p-3 bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <div className="font-medium text-green-900">
                    All handover tasks completed!
                  </div>
                  <div className="text-sm text-green-700">
                    The device is ready to be reassigned to {newTech}.
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {steps.some(step => step.required && !step.completed) && (
            <div className="mt-4 p-3 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <div>
                  <div className="font-medium text-yellow-900">
                    Required tasks pending
                  </div>
                  <div className="text-sm text-yellow-700">
                    Some required handover tasks must be completed before reassignment.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
    </AsyncDataContainer>
  );
}
