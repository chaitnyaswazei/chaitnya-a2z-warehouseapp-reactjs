import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Checkbox } from "../../ui/checkbox";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  CheckCircle, 
  AlertTriangle, 
  X,
  FileText,
  User,
  Package,
  DollarSign,
  Clock,
  MapPin,
  Truck,
  Shield,
  Edit,
  Eye,
  MessageSquare,
  Calendar,
  ArrowRight,
  Building,
  Phone,
  Mail,
  CreditCard
} from "lucide-react";
import { UserRole } from "../../../App";

interface OrderData {
  id: string;
  orderId?: string;
  status: string;
  priority: string;
  merchant?: string;
  items?: Array<{
    sku: string;
    name: string;
    quantity: number;
    price: number;
  }>;
  [key: string]: string | number | boolean | undefined | Array<any>;
}

interface ItemData {
  sku: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  inStock: number;
  reserved: number;
  available: number;
}

interface OrderValidationFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: OrderData;
  currentRole: UserRole;
}

export function OrderValidationFlow({ open, onOpenChange, order, currentRole }: OrderValidationFlowProps) {
  const [isLoading, setIsLoading] = useState(false);

  const [currentStep, setCurrentStep] = useState(1);
  const [validationChecks, setValidationChecks] = useState({
    merchantInfo: false,
    itemsAvailable: false,
    addressValid: false,
    paymentConfirmed: false,
    specialRequirements: false
  });
  const [approvalDecision, setApprovalDecision] = useState("");
  const [approvalNotes, setApprovalNotes] = useState("");
  const [assignedStaff, setAssignedStaff] = useState("");
  const [priority, setPriority] = useState(order?.priority || "medium");
  const [dueDate, setDueDate] = useState("");

  if (!open || !order) return null;

  // Mock order details
  const orderDetails = {
    merchant: {
      name: "TechCorp Solutions",
      email: "orders@techcorp.com",
      phone: "+1 (555) 123-4567",
      type: "Business",
      creditLimit: "$50,000",
      paymentTerms: "Net 30",
      address: {
        street: "123 Business Plaza",
        city: "San Francisco",
        state: "CA",
        zip: "94105",
        country: "USA"
      }
    },
    items: [
      {
        sku: "POS-X200",
        name: "POS Terminal Model X200",
        quantity: 2,
        unitPrice: 899.99,
        totalPrice: 1799.98,
        inStock: 15,
        reserved: 3,
        available: 12
      },
      {
        sku: "PRT-TP80",
        name: "Receipt Printer TP-80", 
        quantity: 3,
        unitPrice: 249.99,
        totalPrice: 749.97,
        inStock: 8,
        reserved: 2,
        available: 6
      }
    ],
    financials: {
      subtotal: 2549.95,
      tax: 204.00,
      shipping: 45.00,
      total: 2798.95,
      paymentMethod: "Credit Card",
      paymentStatus: "Pending",
      creditCheck: "Approved"
    },
    requirements: {
      delivery: "Standard",
      packaging: "Standard",
      insurance: "Basic",
      signature: true,
      timeframe: "3-5 business days"
    }
  };

  const staffMembers = [
    { id: "john-smith", name: "John Smith", role: "Senior Picker", availability: "Available", efficiency: "98%" },
    { id: "sarah-chen", name: "Sarah Chen", role: "Picker", availability: "Available", efficiency: "95%" },
    { id: "mike-davis", name: "Mike Davis", role: "Picker", availability: "Busy", efficiency: "92%" },
    { id: "lisa-wang", name: "Lisa Wang", role: "Team Lead", availability: "Available", efficiency: "99%" }
  ];

  const handleValidationCheck = (checkName: string, checked: boolean) => {
    setValidationChecks(prev => ({
      ...prev,
      [checkName]: checked
    }));
  };

  const isValidationComplete = () => {
    return Object.values(validationChecks).every(check => check);
  };

  const getStockStatus = (item: ItemData) => {
    if (item.available >= item.quantity) return "available";
    if (item.inStock >= item.quantity) return "reserved";
    return "insufficient";
  };

  const getStockStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "reserved": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "insufficient": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">


            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Order Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Order ID:</span>
                    <div className="font-medium">{order.id}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Order Date:</span>
                    <div className="font-medium">Jan 15, 2024</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Priority:</span>
                    <Badge className={`text-xs ${
                      order.priority === "high" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" :
                      order.priority === "high" ? "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400" :
                      order.priority === "medium" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" :
                      "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400"
                    }`}>
                      {order.priority}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Order Value:</span>
                    <div className="font-medium">${orderDetails.financials.total}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Merchant Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Merchant:</span>
                    <div className="font-medium">{orderDetails.merchant.name}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Type:</span>
                    <div className="font-medium">{orderDetails.merchant.type}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Email:</span>
                    <div className="font-medium">{orderDetails.merchant.email}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Phone:</span>
                    <div className="font-medium">{orderDetails.merchant.phone}</div>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted-foreground">Address:</span>
                    <div className="font-medium">
                      {orderDetails.merchant.address.street}, {orderDetails.merchant.address.city}, 
                      {orderDetails.merchant.address.state} {orderDetails.merchant.address.zip}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Order Items & Availability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AsyncDataContainer
                  isLoading={isLoading}
                  isEmpty={orderDetails.items.length === 0}
                  error={error ? toAppError(error) : null}
                  skeletonType="list"
                  skeletonCount={3}
                  emptyState={{
                    icon: Package,
                    title: "No Items",
                    description: "No items in this order",
                    variant: "default" as const,
                  }}
                >
                  <div className="space-y-3">
                    {orderDetails.items.map((item, index) => (
                    <div key={item.sku} className="p-3 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="font-medium text-foreground">{item.name}</div>
                          <div className="text-sm text-muted-foreground">SKU: {item.sku}</div>
                        </div>
                        <Badge className={`text-xs ${getStockStatusColor(getStockStatus(item))}`}>
                          {getStockStatus(item)}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Quantity:</span>
                          <div className="font-medium">{item.quantity}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Available:</span>
                          <div className="font-medium">{item.available}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Unit Price:</span>
                          <div className="font-medium">${item.unitPrice}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Total:</span>
                          <div className="font-medium">${item.totalPrice}</div>
                        </div>
                      </div>
                    </div>
                    ))}
                  </div>
                </AsyncDataContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Financial Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Subtotal:</span>
                    <div className="font-medium">${orderDetails.financials.subtotal}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Tax:</span>
                    <div className="font-medium">${orderDetails.financials.tax}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Shipping:</span>
                    <div className="font-medium">${orderDetails.financials.shipping}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Total:</span>
                    <div className="font-medium text-lg">${orderDetails.financials.total}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Payment Method:</span>
                    <div className="font-medium">{orderDetails.financials.paymentMethod}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Payment Status:</span>
                    <Badge className="bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 text-xs">
                      {orderDetails.financials.paymentStatus}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2">Validation Checklist</h3>
              <p className="text-muted-foreground">Complete all validation checks before approval</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Validation Checks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { 
                      key: "merchantInfo", 
                      label: "Merchant information verified", 
                      desc: "Contact details, address, and business credentials confirmed",
                      icon: User
                    },
                    { 
                      key: "itemsAvailable", 
                      label: "All items available in stock", 
                      desc: "Sufficient inventory to fulfill order quantities",
                      icon: Package
                    },
                    { 
                      key: "addressValid", 
                      label: "Delivery address validated", 
                      desc: "Address format and delivery area confirmed",
                      icon: MapPin
                    },
                    { 
                      key: "paymentConfirmed", 
                      label: "Payment method verified", 
                      desc: "Credit check passed, payment authorization obtained",
                      icon: CreditCard
                    },
                    { 
                      key: "specialRequirements", 
                      label: "Special requirements reviewed", 
                      desc: "Delivery instructions, packaging needs, and timelines",
                      icon: FileText
                    }
                  ].map((check) => (
                    <div key={check.key} className="flex items-start gap-3 p-3 border rounded-lg">
                      <Checkbox
                        checked={validationChecks[check.key as keyof typeof validationChecks]}
                        onCheckedChange={(checked) => handleValidationCheck(check.key, checked as boolean)}
                        className="mt-0.5"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <check.icon className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium text-foreground">{check.label}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">{check.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {isValidationComplete() && (
                  <div className="mt-4 p-3 bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <div className="flex items-center gap-2 text-green-800 dark:text-green-400">
                      <CheckCircle className="w-4 h-4" />
                      <span className="font-medium">All validation checks completed</span>
                    </div>
                    <div className="text-sm text-green-700 mt-1">
                      Order is ready for approval decision
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Risk Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                    <div className="text-lg font-bold text-green-600">Low</div>
                    <div className="text-sm text-green-700">Credit Risk</div>
                  </div>
                  <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                    <div className="text-lg font-bold text-green-600">Normal</div>
                    <div className="text-sm text-green-700">Delivery Risk</div>
                  </div>
                  <div className="text-center p-3 bg-transparent dark:bg-yellow-950/20 rounded-lg">
                    <div className="text-lg font-bold text-yellow-600">Medium</div>
                    <div className="text-sm text-yellow-700">Order Value</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2">Approval Decision</h3>
              <p className="text-muted-foreground">Make final approval decision and assign resources</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Approval Decision</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Decision</Label>
                  <Select value={approvalDecision} onValueChange={setApprovalDecision}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select approval decision" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="approve">Approve Order</SelectItem>
                      <SelectItem value="approve-conditional">Approve with Conditions</SelectItem>
                      <SelectItem value="reject">Reject Order</SelectItem>
                      <SelectItem value="hold">Place on Hold</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="approvalNotes">Approval Notes</Label>
                  <Textarea
                    id="approvalNotes"
                    placeholder="Enter approval notes, conditions, or rejection reasons..."
                    value={approvalNotes}
                    onChange={(e) => setApprovalNotes(e.target.value)}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {(approvalDecision === "approve" || approvalDecision === "approve-conditional") && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Order Configuration</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Priority Level</Label>
                        <Select value={priority} onValueChange={setPriority}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="urgent">Urgent</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="low">Low</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="dueDate">Due Date</Label>
                        <Input
                          id="dueDate"
                          type="datetime-local"
                          value={dueDate}
                          onChange={(e) => setDueDate(e.target.value)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Staff Assignment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <Label>Assign Picker</Label>
                      {staffMembers.map((staff) => (
                        <div 
                          key={staff.id}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                            assignedStaff === staff.id
                              ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                              : 'border-border hover:border-border'
                          }`}
                          onClick={() => setAssignedStaff(staff.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-foreground">{staff.name}</div>
                              <div className="text-sm text-muted-foreground">{staff.role}</div>
                            </div>
                            <div className="text-right">
                              <Badge className={`text-xs ${
                                staff.availability === "Available" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                                "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400"
                              }`}>
                                {staff.availability}
                              </Badge>
                              <div className="text-sm text-muted-foreground mt-1">Efficiency: {staff.efficiency}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 text-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${
              approvalDecision === "approve" || approvalDecision === "approve-conditional"
                ? "bg-transparent dark:bg-green-950/30" : "bg-transparent dark:bg-red-950/30"
            }`}>
              {approvalDecision === "approve" || approvalDecision === "approve-conditional" ? (
                <CheckCircle className="w-8 h-8 text-green-600" />
              ) : (
                <X className="w-8 h-8 text-red-600" />
              )}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {approvalDecision === "approve" ? "Order Approved!" :
                 approvalDecision === "approve-conditional" ? "Conditionally Approved!" :
                 approvalDecision === "reject" ? "Order Rejected" : "Order On Hold"}
              </h3>
              <p className="text-muted-foreground">
                {approvalDecision === "approve" ? "Order has been approved and assigned for processing." :
                 approvalDecision === "approve-conditional" ? "Order approved with specified conditions." :
                 approvalDecision === "reject" ? "Order has been rejected and merchant will be notified." :
                 "Order placed on hold pending additional information."}
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Validation Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Order ID:</span>
                    <div className="font-medium">{order.id}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Decision:</span>
                    <div className="font-medium capitalize">{approvalDecision?.replace('-', ' ')}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Priority:</span>
                    <div className="font-medium capitalize">{priority}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Assigned To:</span>
                    <div className="font-medium">
                      {assignedStaff ? staffMembers.find(s => s.id === assignedStaff)?.name : "Unassigned"}
                    </div>
                  </div>
                  {approvalNotes && (
                    <div className="col-span-2">
                      <span className="text-muted-foreground">Notes:</span>
                      <div className="font-medium">{approvalNotes}</div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1">
                <Eye className="w-4 h-4 mr-2" />
                View Order
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                <ArrowRight className="w-4 h-4 mr-2" />
                {approvalDecision === "approve" || approvalDecision === "approve-conditional" ? 
                  "Start Processing" : "Send Notification"}
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-[95vw] sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Order Validation</h2>
              <p className="text-sm text-muted-foreground">Order {order?.id} - {orderDetails.merchant.name}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b bg-muted">
          <div className="flex items-center justify-between max-w-lg mx-auto">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step 
                    ? 'bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white' 
                    : 'bg-gray-200 text-muted-foreground'
                }`}>
                  {currentStep > step ? <CheckCircle className="w-4 h-4" /> : step}
                </div>
                {step < 4 && (
                  <div className={`w-8 h-0.5 mx-2 ${
                    currentStep > step ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF]' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-2">
            <p className="text-sm text-muted-foreground">
              {currentStep === 1 && "Review Details"}
              {currentStep === 2 && "Validation Checks"}
              {currentStep === 3 && "Approval Decision"}
              {currentStep === 4 && "Complete"}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6">
              {renderStepContent()}
            </div>
          </ScrollArea>
        </div>

        {/* Footer */}
        {currentStep < 4 && (
          <div className="border-t p-6">
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <div className="flex gap-2">
                {currentStep > 1 && (
                  <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                    Previous
                  </Button>
                )}
                <Button 
                  onClick={() => setCurrentStep(currentStep + 1)}
                  disabled={currentStep === 2 && !isValidationComplete()}
                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
                >
                  {currentStep === 1 ? "Start Validation" : 
                   currentStep === 2 ? "Continue to Approval" :
                   currentStep === 3 ? "Submit Decision" : "Complete"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
