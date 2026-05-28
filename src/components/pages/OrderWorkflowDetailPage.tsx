import React, { useState, useEffect } from "react";
import {
  CheckCircle,
  Target,
  Truck,
  User,
  ArrowRight,
  Package,
  RefreshCw,
  X,
  ShieldAlert,
  AlertTriangle,
  Activity,
  ExternalLink
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Alert, AlertDescription } from "../ui/alert";
import { Textarea } from "../ui/textarea";
import { Progress } from "../ui/progress";
import { UnifiedDialog } from "../ui/unified-dialog";
import { ScrollArea } from "../ui/scroll-area";
import { UserRole } from "../../App";
import { toast } from "sonner";
import { PrintPackingSlipPopup } from "../flows/dispatch/PrintPackingSlipPopup";
import { PrintShippingLabelFlow } from "../flows/dispatch/PrintShippingLabelFlow";
import { RequestPickupFlow } from "../flows/dispatch/RequestPickupFlow";
import { ShippingLabelPreviewFlow } from "../flows/dispatch/ShippingLabelPreviewFlow";
import {
  useOrderWorkflow,
  OrderWorkflowHeader,
  OrderPickingSection,
  OrderPackingSection,
  OrderShippingSection,
  formatTime,
  handlePrintPackingSlipComplete,
  handlePrintShippingLabelComplete,
  handleRequestPickupComplete,
  handleGenerateLabel,
  handleDeliveryPartnerChange,
  validateDispatchRequirements
} from "./order-workflow";
import { AsyncDataContainer } from "../ui/async-data-container";

interface OrderWorkflowDetailPageProps {
  currentRole: UserRole;
  orderId?: string;
  onBack?: () => void;
  onCancelOrder?: (orderId: string, cancelReason: string) => void;
}

export function OrderWorkflowDetailPage({
  currentRole,
  orderId,
  onBack,
  onCancelOrder
}: OrderWorkflowDetailPageProps) {
  const workflow = useOrderWorkflow(orderId);

  // Validation functions for steps are in the hook
  const {
    order,
    setOrder,
    activeTab,
    setActiveTab,
    completedSteps,
    setCompletedSteps,
    elapsedTime,
    packageType,
    setPackageType,
    dimensions,
    setDimensions,
    weight,
    setWeight,
    specialHandling,
    setSpecialHandling,
    selectedDeliveryPartner,
    setSelectedDeliveryPartner,
    isGeneratingLabel,
    setIsGeneratingLabel,
    labelGenerated,
    setLabelGenerated,
    showPrintPackingSlip,
    setShowPrintPackingSlip,
    showPrintShippingLabel,
    setShowPrintShippingLabel,
    showRequestPickup,
    setShowRequestPickup,
    showShippingLabelPreview,
    setShowShippingLabelPreview,
    showCancelOrderDialog,
    setShowCancelOrderDialog,
    cancelReason,
    setCancelReason,
    isCancelling,
    setIsCancelling,
    showBlockOrderDialog,
    setShowBlockOrderDialog,
    blockReason,
    setBlockReason,
    isBlocking,
    setIsBlocking,
    showDispatchConfirmation,
    setShowDispatchConfirmation,
    isDispatching,
    setIsDispatching,
    dispatchProgress,
    setDispatchProgress,
    dispatchStep,
    setDispatchStep,
    showSendTrackingDialog,
    setShowSendTrackingDialog,
    isSendingTracking,
    setIsSendingTracking,
    sendingProgress,
    setSendingProgress,
    selectedNotificationChannels,
    setSelectedNotificationChannels,
    customMessage,
    setCustomMessage,
    notificationHistory,
    setNotificationHistory,
    showSendTrackingSuccess,
    setShowSendTrackingSuccess,
    lastSentChannels,
    setLastSentChannels,
    isOverviewComplete,
    isFulfillmentComplete,
    isShippingComplete,
    canAccessStep,
    getStepLockedMessage,
    handleItemAction
  } = workflow;

  const handleCancelOrderClick = () => {
    if (!cancelReason) {
      toast.error("Please select a cancellation reason");
      return;
    }

    setIsCancelling(true);

    // Simulate cancellation process
    setTimeout(() => {
      setIsCancelling(false);
      setShowCancelOrderDialog(false);

      // Call parent handler to update order status and ID
      if (onCancelOrder) {
        onCancelOrder(order.id, cancelReason);
      }

      toast.success("Order cancelled successfully", {
        description: `Order ${order.id} has been cancelled. Reason: ${cancelReason}`
      });

      // Navigate back to orders page
      setTimeout(() => {
        if (onBack) onBack();
      }, 1000);
    }, 1500);
  };

  const handleBlockOrderClick = async () => {
    if (!blockReason) {
      toast.error("Please select a block reason");
      return;
    }

    setIsBlocking(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast.success("Order blocked successfully", {
        description: `Order ${order.id} has been blocked. Reason: ${blockReason}`
      });

      setShowBlockOrderDialog(false);
      setBlockReason("");
    } catch (error) {
      console.error("Block order error:", error);
      toast.error("Failed to block order", {
        description: "An error occurred while blocking the order. Please try again."
      });
    } finally {
      setIsBlocking(false);
    }
  };

  const confirmSendTrackingLink = async () => {
    setIsSendingTracking(true);
    setSendingProgress(0);
    setShowSendTrackingDialog(false);

    try {
      const notifications: Array<{
        id: string;
        channel: string;
        sentAt: string;
        status: "sent" | "delivered" | "failed";
        recipient: string;
      }> = [];

      // Send SMS notification
      if (selectedNotificationChannels.includes("sms")) {
        setSendingProgress(20);
        await new Promise(resolve => setTimeout(resolve, 1000));

        notifications.push({
          id: `sms-${Date.now()}`,
          channel: "SMS",
          sentAt: new Date().toISOString(),
          status: Math.random() > 0.1 ? "delivered" : "sent",
          recipient: order.merchantPhone || "(555) 123-4567"
        });
      }

      // Send email notification
      if (selectedNotificationChannels.includes("email")) {
        setSendingProgress(50);
        await new Promise(resolve => setTimeout(resolve, 800));

        notifications.push({
          id: `email-${Date.now()}`,
          channel: "Email",
          sentAt: new Date().toISOString(),
          status: Math.random() > 0.05 ? "delivered" : "sent",
          recipient: `${order.merchantName.toLowerCase().replace(' ', '.')}@email.com`
        });
      }

      // Complete sending
      setSendingProgress(100);
      await new Promise(resolve => setTimeout(resolve, 500));

      // Update notification history
      setNotificationHistory(prev => [...notifications, ...prev]);

      // Store the channels that were sent for success dialog
      setLastSentChannels([...selectedNotificationChannels]);

      // Auto-close progress and show success dialog
      setTimeout(() => {
        setIsSendingTracking(false);
        setSendingProgress(0);
        setShowSendTrackingSuccess(true);
      }, 1500);

    } catch (error) {
      console.error("Send tracking error:", error);
      toast.error("Failed to send tracking link", {
        description: "An error occurred while sending notifications. Please try again or contact support."
      });

      setIsSendingTracking(false);
      setSendingProgress(0);
    }
  };

  const handleCancelSendTracking = () => {
    setShowSendTrackingDialog(false);
    toast.info("Sending cancelled", {
      description: "Tracking notification sending has been cancelled"
    });
  };

  const handleDispatchOrder = async () => {
    // Validate shipment requirements
    const validation = validateDispatchRequirements(
      order,
      packageType,
      dimensions,
      weight,
      labelGenerated,
      selectedDeliveryPartner
    );

    if (!validation.isValid) {
      toast.error("Cannot ship order", {
        description: `Missing requirements: ${validation.missingRequirements.join(", ")}`
      });
      return;
    }

    // Show confirmation dialog for final shipment
    setShowDispatchConfirmation(true);
  };

  const confirmDispatchOrder = async () => {
    setIsDispatching(true);
    setDispatchProgress(0);
    setShowDispatchConfirmation(false);

    try {
      // Step 1: Validate final requirements
      setDispatchStep("Validating shipment requirements...");
      setDispatchProgress(10);
      await new Promise(resolve => setTimeout(resolve, 800));

      // Step 2: Generate final shipping documentation
      setDispatchStep("Generating shipping documentation...");
      setDispatchProgress(25);
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Step 3: Update carrier systems
      setDispatchStep("Updating carrier tracking systems...");
      setDispatchProgress(45);
      await new Promise(resolve => setTimeout(resolve, 1200));

      // Step 4: Send merchant notifications
      setDispatchStep("Sending merchant notifications...");
      setDispatchProgress(65);
      await new Promise(resolve => setTimeout(resolve, 900));

      // Step 5: Update inventory systems
      setDispatchStep("Updating inventory systems...");
      setDispatchProgress(80);
      await new Promise(resolve => setTimeout(resolve, 700));

      // Step 6: Complete shipment
      setDispatchStep("Finalizing shipment...");
      setDispatchProgress(95);
      await new Promise(resolve => setTimeout(resolve, 500));

      // Final update
      setOrder(prev => ({
        ...prev,
        status: "shipped",
        trackingNumber: prev.trackingNumber || `TRK-${Date.now()}`,
        shippedAt: new Date().toISOString()
      }));

      setDispatchProgress(100);
      setDispatchStep("Order shipped successfully!");

      // Show success notification
      toast.success("Order shipped successfully!", {
        description: `Order ${order.id} has been shipped. Merchant has been notified with tracking information.`
      });

      // Auto-close progress after success
      setTimeout(() => {
        setIsDispatching(false);
        setDispatchProgress(0);
        setDispatchStep("");
        if (!completedSteps.includes('tracking')) {
          setCompletedSteps([...completedSteps, 'tracking']);
        }
      }, 2000);
    } catch (error) {
      console.error("Dispatch error:", error);
      toast.error("Failed to dispatch order", {
        description: "An error occurred while dispatching the order. Please try again."
      });
      setIsDispatching(false);
      setDispatchProgress(0);
      setDispatchStep("");
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <OrderWorkflowHeader
        order={order}
        elapsedTime={elapsedTime}
        onBack={onBack}
        onBlockOrder={() => setShowBlockOrderDialog(true)}
        onCancelOrder={() => setShowCancelOrderDialog(true)}
      />

      {/* Workflow Accordion */}
      <Card>
        <CardContent>
          <Accordion
            type="single"
            collapsible
            value={activeTab}
            onValueChange={(value) => {
              // Allow collapsing (empty value) or opening accessible steps
              if (value === "" || value === undefined) {
                setActiveTab("");
              } else if (canAccessStep(value)) {
                setActiveTab(value);
              } else {
                toast.error("Step locked", {
                  description: getStepLockedMessage(value)
                });
              }
            }}
            className="w-full space-y-4"
          >
            {/* Step 1: Overview */}
            <AccordionItem
              value="overview"
              className={`border rounded-lg px-4 ${!canAccessStep('overview') ? 'opacity-60' : ''}`}
            >
              <AccordionTrigger
                className={`hover:no-underline ${!canAccessStep('overview') ? 'cursor-not-allowed' : ''}`}
                disabled={!canAccessStep('overview')}
              >
                <div className="flex items-center gap-3 w-full">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    completedSteps.includes('overview')
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                      : activeTab === 'overview'
                        ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white'
                        : 'bg-gray-200 text-muted-foreground'
                  }`}>
                    {completedSteps.includes('overview') ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Package className="w-5 h-5" />
                    )}
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="font-semibold">Step 1: Overview</h3>
                    <p className="text-sm text-muted-foreground">Review order details and merchant information</p>
                  </div>
                  {completedSteps.includes('overview') && (
                    <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Completed</Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Merchant Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Name</label>
                          <p className="font-medium">{order.merchantName}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Address</label>
                          <p className="text-sm">{order.merchantAddress}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Phone</label>
                          <p className="text-sm">{order.merchantPhone}</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Order Items Summary</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {order.items.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex-1">
                                <h4 className="font-medium">{item.name}</h4>
                              </div>
                              <span className="text-sm text-muted-foreground">Qty - {item.quantity}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Step Navigation Button */}
                  <div className="flex justify-end gap-4 mt-4 pt-4 border-t">
                    <Button
                      onClick={() => {
                        if (!completedSteps.includes('overview')) {
                          setCompletedSteps([...completedSteps, 'overview']);
                        }
                        setActiveTab('fulfillment');
                        toast.success("Step completed", {
                          description: "Moving to Fulfillment step"
                        });
                      }}
                      className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    >
                      Continue to Fulfillment
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Step 2: Fulfillment */}
            <AccordionItem
              value="fulfillment"
              className={`border rounded-lg px-4 ${!canAccessStep('fulfillment') ? 'opacity-60' : ''}`}
            >
              <AccordionTrigger
                className={`hover:no-underline ${!canAccessStep('fulfillment') ? 'cursor-not-allowed' : ''}`}
                disabled={!canAccessStep('fulfillment')}
              >
                <div className="flex items-center gap-3 w-full">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    completedSteps.includes('fulfillment')
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                      : activeTab === 'fulfillment'
                        ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white'
                        : canAccessStep('fulfillment')
                          ? 'bg-gray-200 text-muted-foreground'
                          : 'bg-muted text-muted-foreground'
                  }`}>
                    {completedSteps.includes('fulfillment') ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Target className="w-5 h-5" />
                    )}
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="font-semibold">Step 2: Fulfillment</h3>
                    <p className="text-sm text-muted-foreground">Pick and pack order items</p>
                    {!canAccessStep('fulfillment') && (
                      <p className="text-xs text-amber-600 mt-1">Lock: {getStepLockedMessage('fulfillment')}</p>
                    )}
                  </div>
                  {completedSteps.includes('fulfillment') && (
                    <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Completed</Badge>
                  )}
                  {!canAccessStep('fulfillment') && !completedSteps.includes('fulfillment') && (
                    <Badge className="bg-muted text-muted-foreground">Locked</Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  {/* Picking Section */}
                  <OrderPickingSection
                    order={order}
                    onItemAction={handleItemAction}
                  />

                  {/* Packing Section */}
                  <OrderPackingSection
                    packageType={packageType}
                    setPackageType={setPackageType}
                    dimensions={dimensions}
                    setDimensions={setDimensions}
                    weight={weight}
                    setWeight={setWeight}
                    specialHandling={specialHandling}
                    setSpecialHandling={setSpecialHandling}
                  />

                  {/* Step Navigation Button */}
                  <div className="flex justify-end gap-4 mt-4 pt-4 border-t">
                    <Button
                      onClick={() => {
                        // Validate all items are packed
                        const unpackedItems = order.items.filter(item => item.status !== "packed");
                        if (unpackedItems.length > 0) {
                          toast.error("Cannot proceed", {
                            description: `${unpackedItems.length} item(s) still need to be packed`
                          });
                          return;
                        }

                        // Validate package configuration
                        const missingFields = [];
                        if (!packageType.trim()) missingFields.push('Package Type');
                        if (!dimensions.trim()) missingFields.push('Dimensions');
                        if (!weight.trim()) missingFields.push('Weight');

                        if (missingFields.length > 0) {
                          toast.error("Cannot proceed", {
                            description: `Please fill in: ${missingFields.join(', ')}`
                          });
                          return;
                        }

                        // All validation passed
                        if (!completedSteps.includes('fulfillment')) {
                          setCompletedSteps([...completedSteps, 'fulfillment']);
                        }
                        setActiveTab('shipping');
                        toast.success("Step completed", {
                          description: "Moving to Shipping step"
                        });
                      }}
                      disabled={!isFulfillmentComplete()}
                      className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Continue to Shipping
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Step 3: Shipping */}
            <AccordionItem
              value="shipping"
              className={`border rounded-lg px-4 ${!canAccessStep('shipping') ? 'opacity-60' : ''}`}
            >
              <AccordionTrigger
                className={`hover:no-underline ${!canAccessStep('shipping') ? 'cursor-not-allowed' : ''}`}
                disabled={!canAccessStep('shipping')}
              >
                <div className="flex items-center gap-3 w-full">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    completedSteps.includes('shipping')
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                      : activeTab === 'shipping'
                        ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white'
                        : canAccessStep('shipping')
                          ? 'bg-gray-200 text-muted-foreground'
                          : 'bg-muted text-muted-foreground'
                  }`}>
                    {completedSteps.includes('shipping') ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Truck className="w-5 h-5" />
                    )}
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="font-semibold">Step 3: Shipping</h3>
                    <p className="text-sm text-muted-foreground">Package handover and ship</p>
                    {!canAccessStep('shipping') && (
                      <p className="text-xs text-amber-600 mt-1">Lock: {getStepLockedMessage('shipping')}</p>
                    )}
                  </div>
                  {completedSteps.includes('shipping') && (
                    <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Completed</Badge>
                  )}
                  {!canAccessStep('shipping') && !completedSteps.includes('shipping') && (
                    <Badge className="bg-muted text-muted-foreground">Locked</Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  <OrderShippingSection
                    order={order}
                    selectedDeliveryPartner={selectedDeliveryPartner}
                    isGeneratingLabel={isGeneratingLabel}
                    onDeliveryPartnerChange={(partnerId) =>
                      handleDeliveryPartnerChange(partnerId, setSelectedDeliveryPartner)
                    }
                    onGenerateLabel={() =>
                      handleGenerateLabel(order, setIsGeneratingLabel, setShowShippingLabelPreview)
                    }
                  />

                  {/* Step Navigation Button */}
                  <div className="flex justify-end gap-4 mt-4 pt-4 border-t">
                    <Button
                      onClick={() => {
                        if (!completedSteps.includes('shipping')) {
                          setCompletedSteps([...completedSteps, 'shipping']);
                        }
                        setLabelGenerated(true);
                        handleDispatchOrder();
                        setActiveTab('tracking');
                        toast.success("Step completed", {
                          description: "Moving to Tracking step"
                        });
                      }}
                      disabled={!labelGenerated && order.items.filter(item => item.status !== "packed").length > 0}
                      className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 disabled:opacity-50"
                    >
                      Continue to Tracking
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Step 4: Tracking */}
            <AccordionItem
              value="tracking"
              className={`border rounded-lg px-4 last:border-b ${!canAccessStep('tracking') ? 'opacity-60' : ''}`}
            >
              <AccordionTrigger
                className={`hover:no-underline ${!canAccessStep('tracking') ? 'cursor-not-allowed' : ''}`}
                disabled={!canAccessStep('tracking')}
              >
                <div className="flex items-center gap-3 w-full">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    completedSteps.includes('tracking')
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                      : activeTab === 'tracking'
                        ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white'
                        : canAccessStep('tracking')
                          ? 'bg-gray-200 text-muted-foreground'
                          : 'bg-muted text-muted-foreground'
                  }`}>
                    {completedSteps.includes('tracking') ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Activity className="w-5 h-5" />
                    )}
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="font-semibold">Step 4: Tracking</h3>
                    <p className="text-sm text-muted-foreground">Monitor delivery progress and tracking</p>
                    {!canAccessStep('tracking') && (
                      <p className="text-xs text-amber-600 mt-1">🔒 {getStepLockedMessage('tracking')}</p>
                    )}
                  </div>
                  {completedSteps.includes('tracking') && (
                    <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Completed</Badge>
                  )}
                  {!canAccessStep('tracking') && !completedSteps.includes('tracking') && (
                    <Badge className="bg-muted text-muted-foreground">Locked</Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  <div className="space-y-4">
                      <CardContent className="space-y-4">
                        {/* Tracking Actions */}
                        <div className="space-y-4">
                          {/* Send Tracking Link */}
                          <div className="flex items-center justify-between p-4 border rounded-lg bg-transparent dark:bg-green-950/20">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-green-500 dark:bg-green-600 rounded-full flex items-center justify-center text-white">
                                <ExternalLink className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="font-medium text-foreground">Send Tracking Link to Merchant</h4>
                                <p className="text-sm text-muted-foreground">SMS and email notification with tracking details</p>
                              </div>
                            </div>
                            <Button
                              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                              onClick={() => {
                                setShowSendTrackingDialog(true);
                              }}
                            >
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Send Link
                            </Button>
                          </div>
                        </div>

                        {/* Tracking Timeline */}
                        <Card className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-950 border-border">
                          <CardHeader>
                            <CardTitle className="text-foreground">Delivery Timeline</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                <div>
                                  <p className="font-medium text-foreground">Package Dispatched</p>
                                  <p className="text-sm text-muted-foreground">
                                    {order.shippedAt
                                      ? `${new Date(order.shippedAt).toLocaleDateString()} - Package handed over to carrier`
                                      : "Today, 2:30 PM - Package handed over to FedEx"}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                <div>
                                  <p className="font-medium text-foreground">In Transit</p>
                                  <p className="text-sm text-muted-foreground">Expected arrival at destination facility</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                                <div>
                                  <p className="font-medium text-muted-foreground">Out for Delivery</p>
                                  <p className="text-sm text-muted-foreground">Estimated tomorrow, 10:00 AM</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                                <div>
                                  <p className="font-medium text-muted-foreground">Delivered</p>
                                  <p className="text-sm text-muted-foreground">Merchant signature required</p>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </CardContent>
                  </div>

                  {/* Workflow Complete Button */}
                  <div className="flex justify-end gap-3 mt-6 pt-6 border-t">
                    <Button
                      onClick={() => {
                        if (!completedSteps.includes('tracking')) {
                          setCompletedSteps([...completedSteps, 'tracking']);
                        }
                        toast.success("Order workflow completed", {
                          description: "All steps have been completed successfully"
                        });
                      }}
                      className="bg-gradient-to-r from-green-500 to-green-600 hover:opacity-90"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Complete Workflow
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      {/* Print Packing Slip Popup */}
      <PrintPackingSlipPopup
        open={showPrintPackingSlip}
        onBack={() => setShowPrintPackingSlip(false)}
        onClose={() => setShowPrintPackingSlip(false)}
        currentRole={currentRole}
        {...{onComplete: handlePrintPackingSlipComplete, order} as any}
      />

      {/* Print Shipping Label Flow */}
      <PrintShippingLabelFlow
        open={showPrintShippingLabel}
        onBack={() => setShowPrintShippingLabel(false)}
        onClose={() => setShowPrintShippingLabel(false)}
        currentRole={currentRole}
        {...{onComplete: handlePrintShippingLabelComplete, order} as any}
      />

      {/* Request Pickup Flow */}
      <RequestPickupFlow
        open={showRequestPickup}
        onBack={() => setShowRequestPickup(false)}
        onClose={() => setShowRequestPickup(false)}
        currentRole={currentRole}
        {...{onComplete: handleRequestPickupComplete, order} as any}
      />

      {/* Shipping Label Preview Flow */}
      <ShippingLabelPreviewFlow
        open={showShippingLabelPreview}
        onBack={() => {
          setShowShippingLabelPreview(false);
          setLabelGenerated(true);
        }}
        onClose={() => setShowShippingLabelPreview(false)}
        currentRole={currentRole}
        {...{order} as any}
      />

      {/* Dispatch Confirmation Dialog */}
      <Dialog open={showDispatchConfirmation} onOpenChange={setShowDispatchConfirmation}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Order Dispatch</DialogTitle>
            <DialogDescription>
              Are you ready to dispatch order {order.id}?
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 p-6">
            <Alert>
              <AlertTriangle className="w-4 h-4" />
              <AlertDescription>
                Once dispatched, the order will be marked as shipped and the merchant will be notified.
              </AlertDescription>
            </Alert>
            <div className="flex gap-3">
              <Button
                onClick={confirmDispatchOrder}
                className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF]"
              >
                Confirm Dispatch
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dispatch Progress Dialog */}
      <Dialog open={isDispatching} onOpenChange={() => {}}>
        <DialogContent className="max-w-md" onInteractOutside={(e) => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5 animate-spin" />
              Dispatching Order
            </DialogTitle>
            <DialogDescription>
              Please wait while we process the shipment
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 p-6">
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span>{dispatchStep}</span>
                <span className="font-bold">{dispatchProgress}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${dispatchProgress}%` }}
                />
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Cancel Order Dialog */}
      <Dialog open={showCancelOrderDialog} onOpenChange={setShowCancelOrderDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-700">
              <X className="w-5 h-5" />
              Cancel Order
            </DialogTitle>
            <DialogDescription>
              Please select a reason for cancelling order {order.id}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 p-6">
            <div className="space-y-4">
              <label className="text-sm font-medium text-muted-foreground">
                Cancellation Reason <span className="text-red-500">*</span>
              </label>
              <Select value={cancelReason} onValueChange={setCancelReason}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a reason..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                  <SelectItem value="merchant-request">Merchant Request</SelectItem>
                  <SelectItem value="incorrect-order">Incorrect Order Details</SelectItem>
                  <SelectItem value="quality-issues">Quality Issues</SelectItem>
                  <SelectItem value="delivery-delay">Cannot Meet Delivery Timeline</SelectItem>
                  <SelectItem value="pricing-error">Pricing Error</SelectItem>
                  <SelectItem value="duplicate-order">Duplicate Order</SelectItem>
                  <SelectItem value="payment-failed">Payment Failed</SelectItem>
                  <SelectItem value="warehouse-error">Warehouse Processing Error</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <AlertDescription className="text-red-800 dark:text-red-400">
                This action cannot be undone. The order will be cancelled and the merchant will be notified.
              </AlertDescription>
            </Alert>

            <div className="flex gap-3 pt-2">
              <Button
                onClick={handleCancelOrderClick}
                disabled={!cancelReason || isCancelling}
                className="w-full bg-red-600 hover:bg-red-700 text-white"
              >
                {isCancelling ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Cancelling...
                  </>
                ) : (
                  <>
                    <X className="w-4 h-4 mr-2" />
                    Cancel Order
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Block Order Dialog */}
      <Dialog open={showBlockOrderDialog} onOpenChange={setShowBlockOrderDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-amber-700">
              <ShieldAlert className="w-5 h-5" />
              Block Order
            </DialogTitle>
            <DialogDescription>
              Please select a reason for blocking order {order.id}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 p-6">
            <div className="space-y-4">
              <label className="text-sm font-medium text-muted-foreground">
                Block Reason <span className="text-amber-500">*</span>
              </label>
              <Select value={blockReason} onValueChange={setBlockReason}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a reason..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low-inventory">Low Inventory</SelectItem>
                  <SelectItem value="out-of-stock">Out of Stock Inventory</SelectItem>
                  <SelectItem value="supplier-delay">Supplier Delay</SelectItem>
                  <SelectItem value="quality-issues">Quality Issues</SelectItem>
                  <SelectItem value="merchant-request">Merchant Request</SelectItem>
                  <SelectItem value="payment-issue">Payment Issue</SelectItem>
                  <SelectItem value="address-verification">Address Verification</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Alert className="border-amber-200 bg-amber-50">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <AlertDescription className="text-amber-800">
                Blocking this order will prevent further processing until the issue is resolved. The merchant will be notified.
              </AlertDescription>
            </Alert>

            <div className="flex gap-3 pt-2">
              <Button
                onClick={handleBlockOrderClick}
                disabled={!blockReason || isBlocking}
                className="flex-1 bg-amber-600 hover:bg-amber-700 text-white"
              >
                {isBlocking ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Blocking...
                  </>
                ) : (
                  <>
                    <ShieldAlert className="w-4 h-4 mr-2" />
                    Block Order
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Send Tracking Link Dialog */}
      <UnifiedDialog
        open={showSendTrackingDialog}
        onOpenChange={setShowSendTrackingDialog}
        title="Send Tracking Notification"
        description="Send tracking information to your merchant via multiple channels"
        size="md"
        hideFooter={false}
        primaryAction={{
          label: `Send Notifications (${selectedNotificationChannels.length})`,
          onClick: confirmSendTrackingLink,
          disabled: selectedNotificationChannels.length === 0 || !customMessage.trim()
        }}
      >
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            {/* Merchant Information */}
            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-3">Merchant Details</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-blue-700 dark:text-blue-300">Name:</span>
                  <div className="font-medium text-blue-900 dark:text-blue-100">{order.merchantName}</div>
                </div>
                <div>
                  <span className="text-blue-700 dark:text-blue-300">Phone:</span>
                  <div className="font-medium text-blue-900 dark:text-blue-100">{order.merchantPhone || "Not provided"}</div>
                </div>
                <div>
                  <span className="text-blue-700 dark:text-blue-300">Order ID:</span>
                  <div className="font-medium text-blue-900 dark:text-blue-100">{order.id}</div>
                </div>
                <div>
                  <span className="text-blue-700 dark:text-blue-300">Tracking Number:</span>
                  <div className="font-medium text-blue-900 dark:text-blue-100 font-mono">{order.trackingNumber || "TRK-2024-001-ABC"}</div>
                </div>
              </div>
            </div>

            {/* Delivery Channel Selection */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Notification Channels</h4>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedNotificationChannels.includes("sms")}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedNotificationChannels(prev => [...prev, "sms"]);
                      } else {
                        setSelectedNotificationChannels(prev => prev.filter(ch => ch !== "sms"));
                      }
                    }}
                    className="w-5 h-5 text-blue-600 border-border rounded focus:ring-blue-500 focus:ring-2"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">SMS Text Message</span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Send to: {order.merchantPhone || "Phone number required"}
                    </div>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedNotificationChannels.includes("email")}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedNotificationChannels(prev => [...prev, "email"]);
                      } else {
                        setSelectedNotificationChannels(prev => prev.filter(ch => ch !== "email"));
                      }
                    }}
                    className="w-5 h-5 text-blue-600 border-border rounded focus:ring-blue-500 focus:ring-2"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">Email Notification</span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Send to: {order.merchantName.toLowerCase().replace(' ', '.')}@email.com
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Message Customization */}
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Customize Message</h4>
              <Textarea
                placeholder="Enter custom message for the merchant..."
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="min-h-[100px] resize-none"
              />
              <div className="text-xs text-muted-foreground">
                The tracking link will be automatically added to your message.
              </div>
            </div>

            {/* Notification History */}
            {notificationHistory.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Recent Notifications</h4>
                <div className="bg-muted border rounded-lg p-3 max-h-32 overflow-y-auto">
                  <div className="space-y-2">
                    {notificationHistory.slice(0, 3).map((notification) => (
                      <div key={notification.id} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            notification.status === 'delivered' ? 'bg-green-500' :
                            notification.status === 'sent' ? 'bg-blue-500' : 'bg-red-500'
                          }`}></div>
                          <span className="font-medium">{notification.channel}</span>
                          <span className="text-muted-foreground">to {notification.recipient}</span>
                        </div>
                        <div className="text-muted-foreground text-xs">
                          {new Date(notification.sentAt).toLocaleTimeString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </UnifiedDialog>

      {/* Sending Progress Dialog */}
      <UnifiedDialog
        open={isSendingTracking}
        onOpenChange={() => {}}
        title="Sending Notifications"
        description="Please wait while we send tracking information to your merchant"
        size="sm"
      >
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            {/* Progress Indicator */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 relative">
                <div className="w-16 h-16 border-4 border-blue-200 dark:border-blue-800 rounded-full"></div>
                <div
                  className="absolute top-0 left-0 w-16 h-16 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"
                  style={{
                    animationDuration: '1s'
                  }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <ExternalLink className="w-6 h-6 text-blue-600" />
                </div>
              </div>

              <div className="text-lg font-semibold text-foreground mb-2">
                {Math.round(sendingProgress)}% Complete
              </div>
              <div className="text-sm text-muted-foreground mb-4">
                Sending tracking notifications via {selectedNotificationChannels.join(", ").toUpperCase()}...
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="text-blue-600 font-medium">{Math.round(sendingProgress)}%</span>
              </div>
              <Progress value={sendingProgress} className="h-3" />
            </div>

            {/* Send Steps */}
            <div className="space-y-2 text-sm">
              {selectedNotificationChannels.includes("sms") && (
                <div className={`flex items-center gap-2 ${sendingProgress >= 20 ? 'text-green-600' : 'text-muted-foreground'}`}>
                  {sendingProgress >= 50 ? <CheckCircle className="w-4 h-4" /> : <div className="w-4 h-4 border-2 border-current rounded-full"></div>}
                  <span>SMS notification sent</span>
                </div>
              )}
              {selectedNotificationChannels.includes("email") && (
                <div className={`flex items-center gap-2 ${sendingProgress >= 50 ? 'text-green-600' : 'text-muted-foreground'}`}>
                  {sendingProgress >= 100 ? <CheckCircle className="w-4 h-4" /> : <div className="w-4 h-4 border-2 border-current rounded-full"></div>}
                  <span>Email notification sent</span>
                </div>
              )}
              <div className={`flex items-center gap-2 ${sendingProgress >= 100 ? 'text-green-600' : 'text-muted-foreground'}`}>
                {sendingProgress >= 100 ? <CheckCircle className="w-4 h-4" /> : <div className="w-4 h-4 border-2 border-current rounded-full"></div>}
                <span>All notifications delivered</span>
              </div>
            </div>
          </div>
        </ScrollArea>
      </UnifiedDialog>

      {/* Send Tracking Success Dialog */}
      <UnifiedDialog
        open={showSendTrackingSuccess}
        onOpenChange={setShowSendTrackingSuccess}
        title="Notifications Sent"
        size="xs"
        hideFooter={false}
        primaryAction={{
          label: "Done",
          onClick: () => setShowSendTrackingSuccess(false)
        }}
      >
        <div className="p-6 text-center">
          <div className="w-12 h-12 mx-auto mb-3 bg-green-100 dark:bg-green-950/30 rounded-full flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-sm text-muted-foreground">
            Merchant notified via {lastSentChannels.map(ch => ch.toUpperCase()).join(" & ")}
          </p>
        </div>
      </UnifiedDialog>
    </div>
  );
}
