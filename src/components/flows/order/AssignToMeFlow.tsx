import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ScrollArea } from "../../ui/scroll-area";
import { Alert, AlertDescription } from "../../ui/alert";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  User, 
  Package, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Calendar,
  ArrowRight,
  RefreshCw
} from "lucide-react";
import { UserRole } from "../../../App";
import { toast } from "sonner";

interface AssignToMeFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  orderId?: string;
  orderData?: {
    orderNumber: string;
    merchant: string;
    items: number;
    priority: string;
    estimatedTime: string;
    value: number;
    dueDate: string;
    status: string;
  };
}

export function AssignToMeFlow({ onBack, onClose, currentRole, orderId, orderData }: AssignToMeFlowProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isAssigning, setIsAssigning] = useState(false);
  const [estimatedCompletion, setEstimatedCompletion] = useState("");
  const [priority, setPriority] = useState(orderData?.priority || "medium");
  const [notes, setNotes] = useState("");

  const handleAssign = async () => {
    setIsAssigning(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success("Order assigned successfully", {
      description: `Order ${orderData?.orderNumber} has been assigned to you`
    });
    
    setIsAssigning(false);
    onClose();
  };

  const getPriorityColor = (p: string) => {
    const colors: Record<string, string> = {
      low: 'bg-muted text-muted-foreground',
      medium: 'bg-transparent dark:bg-blue-950/30 text-blue-700',
      high: 'bg-transparent dark:bg-orange-950/30 text-orange-700',
      urgent: 'bg-transparent dark:bg-red-950/30 text-red-700'
    };
    return colors[p] || colors.medium;
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Assign Order to Me</h2>
              <p className="text-sm text-muted-foreground">
                Configure assignment details for {orderData?.orderNumber}
              </p>
            </div>
          </div>
          <Badge className={getPriorityColor(orderData?.priority || 'medium')}>
            {orderData?.priority || 'medium'} priority
          </Badge>
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          <AsyncDataContainer
            isLoading={isLoading}
            error={error ? toAppError(error) : null}
          >
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Order Number</label>
                    <p className="font-medium">{orderData?.orderNumber}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Merchant</label>
                    <p className="font-medium">{orderData?.merchant}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Items</label>
                    <p className="font-medium">{orderData?.items} items</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Value</label>
                    <p className="font-medium">${orderData?.value?.toFixed(2)}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Due Date</label>
                    <p className="font-medium">{orderData?.dueDate}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Est. Time</label>
                    <p className="font-medium">{orderData?.estimatedTime}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Assignment Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Assignment Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">
                    Estimated Completion Time
                  </label>
                  <Select value={estimatedCompletion} onValueChange={setEstimatedCompletion}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select estimated time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30min">30 minutes</SelectItem>
                      <SelectItem value="1hr">1 hour</SelectItem>
                      <SelectItem value="2hr">2 hours</SelectItem>
                      <SelectItem value="3hr">3 hours</SelectItem>
                      <SelectItem value="4hr">4 hours</SelectItem>
                      <SelectItem value="today">End of day</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">
                    Priority Override
                  </label>
                  <Select value={priority} onValueChange={setPriority}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">
                    Assignment Notes (Optional)
                  </label>
                  <Textarea
                    placeholder="Add any notes about this assignment..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Confirmation Alert */}
            <Alert className="border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
              <AlertTriangle className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800 dark:text-blue-400">
                By assigning this order to yourself, you are responsible for completing the fulfillment process within the estimated time frame.
              </AlertDescription>
            </Alert>
          </AsyncDataContainer>
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="p-4 border-t bg-card">
        <div className="flex justify-between items-center">
          <Button variant="outline" onClick={onBack}>
            Cancel
          </Button>
          <Button
            onClick={handleAssign}
            disabled={isAssigning}
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
          >
            {isAssigning ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Assigning...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                Assign to Me
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

