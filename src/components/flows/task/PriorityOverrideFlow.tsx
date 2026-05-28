import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  AlertTriangle, 
  Clock, 
  Search, 
  Filter,
  CheckCircle,
  X,
  User,
  Package,
  FileText,
  TrendingUp,
  Shield
} from "lucide-react";
import { UserRole } from "../../../App";

interface PriorityOverrideFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function PriorityOverrideFlow({ onBack, onClose, currentRole }: PriorityOverrideFlowProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [overrideReason, setOverrideReason] = useState("");
  const [newPriority, setNewPriority] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Mock orders data
  const orders = [
    {
      id: "ORD-001",
      merchant: "TechCorp Solutions",
      items: 15,
      currentPriority: "medium",
      slaDeadline: "4:30 PM Today",
      slaStatus: "at-risk",
      assignedTo: "John Smith",
      estimatedTime: "45 min",
      created: "2 hours ago"
    },
    {
      id: "ORD-003",
      merchant: "Quick Mart",
      items: 23,
      currentPriority: "low",
      slaDeadline: "5:15 PM Today",
      slaStatus: "on-time",
      assignedTo: "Sarah Johnson",
      estimatedTime: "60 min",
      created: "1 hour ago"
    },
    {
      id: "ORD-005",
      merchant: "Retail Express",
      items: 8,
      currentPriority: "high",
      slaDeadline: "3:30 PM Today",
      slaStatus: "breached",
      assignedTo: "Mike Chen",
      estimatedTime: "30 min",
      created: "4 hours ago"
    },
    {
      id: "ORD-007",
      merchant: "Food Haven",
      items: 19,
      currentPriority: "medium",
      slaDeadline: "6:00 PM Today",
      slaStatus: "on-time",
      assignedTo: "Lisa Wang",
      estimatedTime: "50 min",
      created: "30 min ago"
    }
  ];

  const filteredOrders = orders.filter(order =>
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.assignedTo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'medium': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400';
      case 'low': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getSlaColor = (status: string) => {
    switch (status) {
      case 'breached': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'at-risk': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'on-time': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const handleOrderSelect = (orderId: string) => {
    setSelectedOrders(prev =>
      prev.includes(orderId)
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleOverride = () => {
    setShowConfirmation(true);
  };

  const confirmOverride = () => {
    // Simulate API call
    console.log('Overriding priority for orders:', selectedOrders);
    console.log('New priority:', newPriority);
    console.log('Reason:', overrideReason);
    
    // Reset form
    setSelectedOrders([]);
    setOverrideReason("");
    setNewPriority("");
    setShowConfirmation(false);
    onClose();
  };

  if (showConfirmation) {
    return (
      <div className="h-full flex flex-col">
        <div className="flex-1 flex items-center justify-center p-6">
          <Card className="max-w-md w-full">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-transparent dark:bg-yellow-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-yellow-600" />
              </div>
              <CardTitle className="text-xl">Confirm Priority Override</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center text-muted-foreground">
                You are about to override the priority for {selectedOrders.length} order(s).
              </div>
              
              <div className="p-4 bg-muted rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Orders:</span>
                  <span className="font-medium">{selectedOrders.join(", ")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">New Priority:</span>
                  <Badge className={getPriorityColor(newPriority)}>
                    {newPriority.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Reason:</span>
                  <span className="font-medium text-right">{overrideReason}</span>
                </div>
              </div>

              <div className="p-3 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-yellow-800 dark:text-yellow-400">
                  <p className="font-medium">Important Notice</p>
                  <ul className="mt-2 space-y-1 text-xs">
                    <li>• This action will affect SLA commitments</li>
                    <li>• Team assignments may be automatically adjusted</li>
                    <li>• All changes will be logged for audit purposes</li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setShowConfirmation(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={confirmOverride}
                  className="flex-1 bg-yellow-600 hover:bg-yellow-700"
                >
                  Confirm Override
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <AsyncDataContainer isLoading={isLoading} error={null}>
      <div className="h-full flex flex-col">
        {/* Search Header */}
        <div className="flex-shrink-0 p-4 border-b bg-muted">
        <div className="flex gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search orders by ID, merchant, or staff..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Orders List */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Select Orders to Override</h3>
              <Badge variant="secondary">
                {selectedOrders.length} selected
              </Badge>
            </div>

            <div className="space-y-3">
              {filteredOrders.map((order) => (
                <Card 
                  key={order.id} 
                  className={`cursor-pointer transition-all duration-200 ${
                    selectedOrders.includes(order.id) 
                      ? 'ring-2 ring-blue-500 bg-transparent dark:bg-blue-950/20' 
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => handleOrderSelect(order.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                          selectedOrders.includes(order.id)
                            ? 'bg-blue-600 border-blue-600'
                            : 'border-border'
                        }`}>
                          {selectedOrders.includes(order.id) && (
                            <CheckCircle className="w-3 h-3 text-white" />
                          )}
                        </div>
                        
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-foreground">{order.id}</span>
                            <Badge className={getPriorityColor(order.currentPriority)}>
                              {order.currentPriority.toUpperCase()}
                            </Badge>
                            <Badge className={getSlaColor(order.slaStatus)}>
                              {order.slaStatus.replace('-', ' ').toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{order.merchant}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                            <span className="flex items-center gap-1">
                              <Package className="w-3 h-3" />
                              {order.items} items
                            </span>
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {order.assignedTo}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Due: {order.slaDeadline}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-sm font-medium text-foreground">{order.estimatedTime}</div>
                        <div className="text-xs text-muted-foreground">Est. time</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </ScrollArea>
      </div>

      {/* Override Form */}
      {selectedOrders.length > 0 && (
        <div className="flex-shrink-0 border-t bg-card p-4 space-y-4">
          <h4 className="font-medium text-foreground">Priority Override Details</h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="newPriority">New Priority Level</Label>
              <Select value={newPriority} onValueChange={setNewPriority}>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="low">Low Priority</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="reason">Override Reason</Label>
              <Select value={overrideReason} onValueChange={setOverrideReason}>
                <SelectTrigger>
                  <SelectValue placeholder="Select reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="merchant-escalation">Merchant Escalation</SelectItem>
                  <SelectItem value="sla-recovery">SLA Recovery</SelectItem>
                  <SelectItem value="operational-efficiency">Operational Efficiency</SelectItem>
                  <SelectItem value="resource-optimization">Resource Optimization</SelectItem>
                  <SelectItem value="other">Other (specify below)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {overrideReason === "other" && (
            <div>
              <Label htmlFor="customReason">Specify Reason</Label>
              <Textarea
                id="customReason"
                placeholder="Please provide details for the priority override..."
                rows={2}
              />
            </div>
          )}

          <div className="flex gap-3">
            <Button variant="outline" onClick={onBack} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={handleOverride}
              disabled={!newPriority || !overrideReason}
              className="flex-1 bg-yellow-600 hover:bg-yellow-700"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Override Priority ({selectedOrders.length})
            </Button>
          </div>
        </div>
      )}
      </div>
    </AsyncDataContainer>
  );
}
