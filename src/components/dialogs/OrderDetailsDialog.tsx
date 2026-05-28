import React from 'react';
import { UnifiedDialog } from '../ui/unified-dialog';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { 
  Package, 
  Clock, 
  User, 
  MapPin, 
  Building, 
  AlertTriangle, 
  CheckCircle,
  Calendar,
  DollarSign,
  Truck,
  Target,
  FileText,
  Eye,
  Timer,
  AlertOctagon
} from 'lucide-react';

interface ProcessStep {
  id: string;
  name: string;
  status: "pending" | "in-progress" | "completed" | "skipped" | "failed";
  assignedTo?: string;
  startTime?: string;
  endTime?: string;
  slaTime: number;
  required: boolean;
  order: number;
}

interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  details: string;
  level: "info" | "warning" | "error" | "system";
}

interface Order {
  id: string;
  merchantName: string;
  status: "pending" | "picking" | "packing" | "packed" | "handover" | "shipped" | "delivered" | "exception" | "cancelled" | "on-hold" | "returned";
  priority: "low" | "medium" | "high" | "critical" | "urgent";
  assignedTo?: string;
  assignedStaff?: string;
  assignedManager?: string;
  warehouse: string;
  zone: string;
  itemCount: number;
  estimatedCompletion: string;
  slaStatus: "on-time" | "at-risk" | "overdue" | "violated";
  timeRemaining: string;
  location: string;
  deliveryPartner?: string;
  specialHandling?: string[];
  progress: number;
  createdAt: string;
  lastUpdated: string;
  exceptions?: string[];
  auditLog: AuditLogEntry[];
  processSteps: ProcessStep[];
  complianceFlags?: string[];
  value?: number;
  returnReason?: string;
  cancellationReason?: string;
}

interface OrderDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
}

export function OrderDetailsDialog({ isOpen, onClose, order }: OrderDetailsDialogProps) {
  if (!order) return null;

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "picking": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "packing": return "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400";
      case "packed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "handover": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "shipped": return "bg-transparent dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-400";
      case "delivered": return "bg-emerald-100 text-emerald-800";
      case "exception": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "cancelled": return "bg-muted text-foreground";
      case "returned": return "bg-amber-100 text-amber-800";
      case "on-hold": return "bg-amber-100 text-amber-800";
      default: return "bg-muted text-foreground";
    }
  };

  const getPriorityColor = (priority: Order["priority"]) => {
    switch (priority) {
      case "critical": return "bg-red-200 text-red-900 border border-red-300";
      case "urgent": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "medium": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "low": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const getSLAColor = (slaStatus: Order["slaStatus"]) => {
    switch (slaStatus) {
      case "on-time": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "at-risk": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "overdue": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "violated": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getProcessStepColor = (status: ProcessStep["status"]) => {
    switch (status) {
      case "completed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "in-progress": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "pending": return "bg-muted text-foreground";
      case "failed": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "skipped": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getAuditLogIcon = (level: AuditLogEntry["level"]) => {
    switch (level) {
      case "info": return <CheckCircle className="w-4 h-4 text-blue-600" />;
      case "warning": return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case "error": return <AlertOctagon className="w-4 h-4 text-red-600" />;
      case "system": return <FileText className="w-4 h-4 text-muted-foreground" />;
      default: return <FileText className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <UnifiedDialog 
      open={isOpen} 
      onOpenChange={(open) => !open && onClose()} 
      title={`Order Details - ${order.id}`}
      description={`Complete order information and processing history`}
      size="xl"
    >
      <ScrollArea className="max-h-[calc(90vh-8rem)] pr-6">
        <div className="space-y-6">
          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Merchant:</span>
                    <span className="text-sm text-muted-foreground">{order.merchantName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Merchant:</span>
                    <span className="text-sm text-muted-foreground">{order.merchantName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Location:</span>
                    <span className="text-sm text-muted-foreground">{order.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Created:</span>
                    <span className="text-sm text-muted-foreground">{new Date(order.createdAt).toLocaleString()}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Items:</span>
                    <span className="text-sm text-muted-foreground">{order.itemCount}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Value:</span>
                    <span className="text-sm text-muted-foreground">${order.value?.toLocaleString() || 'N/A'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Delivery Partner:</span>
                    <span className="text-sm text-muted-foreground">{order.deliveryPartner || 'Not assigned'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Last Updated:</span>
                    <span className="text-sm text-muted-foreground">{new Date(order.lastUpdated).toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex flex-wrap gap-2">
                <Badge className={getStatusColor(order.status)}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </Badge>
                <Badge className={getPriorityColor(order.priority)}>
                  {order.priority.toUpperCase()} Priority
                </Badge>
                <Badge className={getSLAColor(order.slaStatus)}>
                  SLA {order.slaStatus.charAt(0).toUpperCase() + order.slaStatus.slice(1)}
                </Badge>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Progress</span>
                  <span className="text-sm text-muted-foreground">{Math.round(order.progress)}%</span>
                </div>
                <Progress value={order.progress} className="w-full" />
              </div>

              {order.specialHandling && order.specialHandling.length > 0 && (
                <div>
                  <span className="text-sm font-medium">Special Handling:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {order.specialHandling.map((item, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {order.exceptions && order.exceptions.length > 0 && (
                <div className="p-3 bg-transparent dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span className="text-sm font-medium text-red-800 dark:text-red-400">Exceptions</span>
                  </div>
                  <ul className="space-y-1">
                    {order.exceptions.map((exception, index) => (
                      <li key={index} className="text-sm text-red-700">• {exception}</li>
                    ))}
                  </ul>
                </div>
              )}

              {order.complianceFlags && order.complianceFlags.length > 0 && (
                <div className="p-3 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm font-medium text-yellow-800 dark:text-yellow-400">Compliance Flags</span>
                  </div>
                  <ul className="space-y-1">
                    {order.complianceFlags.map((flag, index) => (
                      <li key={index} className="text-sm text-yellow-700">• {flag}</li>
                    ))}
                  </ul>
                </div>
              )}

              {(order.returnReason || order.cancellationReason) && (
                <div className="p-3 bg-muted border border-border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      {order.returnReason ? 'Return Reason' : 'Cancellation Reason'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {order.returnReason || order.cancellationReason}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Detailed Information Tabs */}
          <Tabs defaultValue="process" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="process">Process Steps</TabsTrigger>
              <TabsTrigger value="audit">Audit Log</TabsTrigger>
            </TabsList>
            
            <TabsContent value="process" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Process Steps</CardTitle>
                  <CardDescription>
                    Order fulfillment workflow and step completion status
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {order.processSteps && order.processSteps.length > 0 ? (
                    <ScrollArea className="h-64">
                      <div className="space-y-3">
                        {order.processSteps
                          .sort((a, b) => a.order - b.order)
                          .map((step) => (
                          <div key={step.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium">{step.name}</span>
                                <Badge className={getProcessStepColor(step.status)}>
                                  {step.status}
                                </Badge>
                                {step.required && (
                                  <Badge variant="outline" className="text-xs">Required</Badge>
                                )}
                              </div>
                              <div className="text-sm text-muted-foreground space-y-1">
                                {step.assignedTo && (
                                  <div>Assigned to: {step.assignedTo}</div>
                                )}
                                {step.startTime && (
                                  <div>Started: {new Date(step.startTime).toLocaleString()}</div>
                                )}
                                {step.endTime && (
                                  <div>Completed: {new Date(step.endTime).toLocaleString()}</div>
                                )}
                                <div>SLA Time: {step.slaTime} minutes</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-8">
                      No process steps available for this order
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="audit" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Audit Log</CardTitle>
                  <CardDescription>
                    Complete history of order activities and system events
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-64">
                    <div className="space-y-3">
                      {order.auditLog
                        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                        .map((entry) => (
                        <div key={entry.id} className="flex gap-3 p-3 border rounded-lg">
                          <div className="flex-shrink-0 mt-0.5">
                            {getAuditLogIcon(entry.level)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">{entry.action}</span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(entry.timestamp).toLocaleString()}
                              </span>
                            </div>
                            <div className="text-sm text-muted-foreground mb-1">
                              By: {entry.user}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {entry.details}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </ScrollArea>
    </UnifiedDialog>
  );
}
