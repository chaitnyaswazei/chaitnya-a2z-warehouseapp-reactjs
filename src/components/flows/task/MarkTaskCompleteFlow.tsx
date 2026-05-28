import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader } from "../../ui/card";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Progress } from "../../ui/progress";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  CheckCircle,
  Clock,
  Package,
  AlertTriangle,
  RefreshCw,
  User,
  MapPin,
  Target,
  TrendingUp
} from "lucide-react";
import { UserRole } from "../../../App";

interface MarkTaskCompleteFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface ActiveTask {
  id: string;
  taskNumber: string;
  orderNumber: string;
  merchant: string;
  items: TaskItem[];
  startTime: string;
  estimatedTime: string;
  actualTime?: string;
  zone: string;
  progress: number;
}

interface TaskItem {
  id: string;
  sku: string;
  name: string;
  location: string;
  quantityRequired: number;
  quantityPicked: number;
  status: 'pending' | 'completed' | 'issue';
  notes?: string;
}

const mockActiveTask: ActiveTask = {
  id: "1",
  taskNumber: "PICK-2024-001",
  orderNumber: "ORD-2024-001",
  merchant: "TechStore Plus",
  startTime: "13:45",
  estimatedTime: "45 mins",
  actualTime: "38 mins",
  zone: "Zone A",
  progress: 95,
  items: [
    {
      id: "1",
      sku: "IPAD-PRO-128",
      name: "iPad Pro 128GB",
      location: "A1-B2-S3",
      quantityRequired: 2,
      quantityPicked: 2,
      status: "completed"
    },
    {
      id: "2",
      sku: "IPHONE-15-BLK",
      name: "iPhone 15 Black",
      location: "A2-C1-S1",
      quantityRequired: 3,
      quantityPicked: 3,
      status: "completed"
    },
    {
      id: "3",
      sku: "AIRPODS-PRO",
      name: "AirPods Pro",
      location: "B1-A3-S2",
      quantityRequired: 2,
      quantityPicked: 1,
      status: "issue",
      notes: "Only 1 unit available in location"
    }
  ]
};

export function MarkTaskCompleteFlow({ onBack, onClose, currentRole }: MarkTaskCompleteFlowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isCompleting, setIsCompleting] = useState(false);
  const [taskCompleted, setTaskCompleted] = useState(false);
  const [activeTask, setActiveTask] = useState<ActiveTask | null>(null);
  const [completionNotes, setCompletionNotes] = useState("");
  const [qualityRating, setQualityRating] = useState("");
  const [issuesReported, setIssuesReported] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveTask(mockActiveTask);
      setIsLoading(false);
      // Simulate potential error scenario
      // setError(new Error("Failed to load active task"));
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleCompleteTask = async () => {
    setIsCompleting(true);

    // Simulate task completion
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsCompleting(false);
    setTaskCompleted(true);

    // Auto-close after showing success
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  const completedItems = activeTask?.items.filter(item => item.status === 'completed').length || 0;
  const totalItems = activeTask?.items.length || 0;
  const hasIssues = activeTask?.items.some(item => item.status === 'issue') || false;

  if (isLoading) {
    return (
      <div className="h-full flex flex-col">
        <div className="p-4 border-b bg-gradient-to-r from-orange-50 to-amber-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <Target className="h-4 w-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Complete Current Task</h3>
              <p className="text-sm text-muted-foreground">Review and finalize your picking task</p>
            </div>
          </div>
        </div>
        <div className="flex-1 p-8">
          <AsyncDataContainer
            isLoading={isLoading}
            isEmpty={false}
            error={null}
            skeletonType="card"
            skeletonCount={3}
            emptyState={{
              icon: Target,
              title: "No Active Task",
              description: "Unable to retrieve your active task",
              variant: "default" as const,
            }}
          >
            <div />
          </AsyncDataContainer>
        </div>
      </div>
    );
  }

  if (taskCompleted) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-6 p-8">
        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center animate-pulse">
          <CheckCircle className="h-8 w-8 text-white" />
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold text-green-900">Task Completed!</h3>
          <p className="text-green-700">Great work! Your picking task has been marked as complete.</p>
        </div>
        <Card className="w-full max-w-md border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
          <CardContent className="p-4 text-center">
            <p className="text-sm text-green-800 dark:text-green-400">
              <strong>{activeTask?.taskNumber}</strong> has been completed successfully.
              Your next task will be assigned shortly.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!activeTask) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-6 p-8">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
          <Target className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold text-foreground">No Active Task</h3>
          <p className="text-muted-foreground">You don't have any active picking tasks to complete.</p>
        </div>
        <Button onClick={onBack} variant="outline">
          Back to Menu
        </Button>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Task Header */}
      <div className="p-4 border-b bg-gradient-to-r from-orange-50 to-amber-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
            <Target className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Complete Current Task</h3>
            <p className="text-sm text-muted-foreground">Review and finalize your picking task</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 space-y-6">
        {/* Task Overview */}
        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-orange-50 to-amber-50">
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <h4 className="text-xl font-semibold text-foreground">{activeTask.taskNumber}</h4>
                <p className="text-muted-foreground">{activeTask.orderNumber} • {activeTask.merchant}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>{activeTask.zone}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>Started: {activeTask.startTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    <span>Time: {activeTask.actualTime || activeTask.estimatedTime}</span>
                  </div>
                </div>
              </div>
              <Badge className="bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
                {completedItems}/{totalItems} Complete
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="pt-0">
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Overall Progress</span>
                <span className="font-medium">{Math.round((completedItems / totalItems) * 100)}%</span>
              </div>
              <Progress value={(completedItems / totalItems) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Items Review */}
        <div className="space-y-3">
          <h5 className="font-semibold text-foreground flex items-center gap-2">
            <Package className="h-4 w-4" />
            Items Review
          </h5>

          {activeTask.items.map((item) => (
            <Card
              key={item.id}
              className={`border ${
                item.status === 'completed' ? 'border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20' :
                item.status === 'issue' ? 'border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20' :
                'border-border'
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={item.status === 'completed'}
                      disabled
                      className="h-5 w-5"
                    />
                    <div className="space-y-1">
                      <h6 className="font-medium text-foreground">{item.name}</h6>
                      <p className="text-sm text-muted-foreground">{item.sku} • {item.location}</p>
                      <p className="text-sm">
                        Picked: <span className="font-medium">{item.quantityPicked}/{item.quantityRequired}</span>
                      </p>
                      {item.notes && (
                        <p className="text-sm text-orange-700 bg-transparent dark:bg-orange-950/30 rounded px-2 py-1">
                          Note: {item.notes}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <Badge className={
                      item.status === 'completed' ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' :
                      item.status === 'issue' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                      'bg-muted text-foreground'
                    }>
                      {item.status === 'completed' ? 'Complete' :
                       item.status === 'issue' ? 'Issue' : 'Pending'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Completion Form */}
        <Card>
          <CardHeader>
            <h5 className="font-semibold text-foreground">Task Completion Details</h5>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Quality Rating */}
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-2">
                Quality Rating
              </label>
              <Select value={qualityRating} onValueChange={setQualityRating}>
                <SelectTrigger>
                  <SelectValue placeholder="Rate the task quality..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excellent">Excellent - All items found and picked correctly</SelectItem>
                  <SelectItem value="good">Good - Minor issues encountered</SelectItem>
                  <SelectItem value="fair">Fair - Some items had location issues</SelectItem>
                  <SelectItem value="poor">Poor - Multiple issues encountered</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Issues Checkboxes */}
            {hasIssues && (
              <div>
                <label className="text-sm font-medium text-muted-foreground block mb-2">
                  Issues Encountered (Optional)
                </label>
                <div className="space-y-2">
                  {['Incorrect inventory count', 'Item location mismatch', 'Damaged items found', 'Missing items'].map((issue) => (
                    <div key={issue} className="flex items-center space-x-2">
                      <Checkbox
                        id={issue}
                        checked={issuesReported.includes(issue)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setIssuesReported([...issuesReported, issue]);
                          } else {
                            setIssuesReported(issuesReported.filter(i => i !== issue));
                          }
                        }}
                      />
                      <label htmlFor={issue} className="text-sm text-muted-foreground">
                        {issue}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Completion Notes */}
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-2">
                Additional Notes (Optional)
              </label>
              <Textarea
                placeholder="Add any additional notes about this task..."
                value={completionNotes}
                onChange={(e) => setCompletionNotes(e.target.value)}
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Completion Warning */}
        {hasIssues && (
          <Card className="border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h6 className="font-medium text-yellow-900">Issues Detected</h6>
                  <p className="text-sm text-yellow-800 dark:text-yellow-400">
                    Some items have reported issues. Please ensure all issues are documented
                    before completing the task.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={onBack}
            className="flex-1"
            disabled={isCompleting}
          >
            Back to Tasks
          </Button>
          <Button
            onClick={handleCompleteTask}
            disabled={isCompleting || (hasIssues && !qualityRating)}
            className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
          >
            {isCompleting ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Completing Task...
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Complete Task
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
