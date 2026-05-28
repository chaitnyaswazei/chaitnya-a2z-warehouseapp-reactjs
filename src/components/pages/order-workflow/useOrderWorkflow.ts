import { useState, useEffect } from "react";
import { Order, ScanResult, NotificationRecord, RescheduleRecord, mockOrder } from "./types";
import { toast } from "sonner";

export function useOrderWorkflow(orderId?: string) {
  const [order, setOrder] = useState<Order>(mockOrder);
  const [activeTab, setActiveTab] = useState("overview");
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [itemNotes, setItemNotes] = useState<Record<string, string>>({});
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Print flows state
  const [showPrintPackingSlip, setShowPrintPackingSlip] = useState(false);
  const [showPrintShippingLabel, setShowPrintShippingLabel] = useState(false);
  const [showRequestPickup, setShowRequestPickup] = useState(false);
  const [showShippingLabelPreview, setShowShippingLabelPreview] = useState(false);

  // Review items state
  const [showReviewItems, setShowReviewItems] = useState(false);
  const [reviewNotes, setReviewNotes] = useState<Record<string, string>>({});

  // Generate label state
  const [isGeneratingLabel, setIsGeneratingLabel] = useState(false);
  const [labelGenerated, setLabelGenerated] = useState(false);

  // Delivery partner state
  const [selectedDeliveryPartner, setSelectedDeliveryPartner] = useState("fedex-express");

  // Package scanning state
  const [showPackageScan, setShowPackageScan] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanningProgress, setScanningProgress] = useState(0);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);

  // Signature capture state
  const [showSignatureCapture, setShowSignatureCapture] = useState(false);
  const [signatureData, setSignatureData] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [signatureCanvas, setSignatureCanvas] = useState<HTMLCanvasElement | null>(null);
  const [signatureContext, setSignatureContext] = useState<CanvasRenderingContext2D | null>(null);
  const [signatureEmpty, setSignatureEmpty] = useState(true);

  // Package configuration state
  const [packageType, setPackageType] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [weight, setWeight] = useState("");
  const [specialHandling, setSpecialHandling] = useState("");

  // Dispatch order state
  const [isDispatching, setIsDispatching] = useState(false);
  const [showDispatchConfirmation, setShowDispatchConfirmation] = useState(false);
  const [dispatchProgress, setDispatchProgress] = useState(0);
  const [dispatchStep, setDispatchStep] = useState<string>("");

  // Send tracking link state
  const [showSendTrackingDialog, setShowSendTrackingDialog] = useState(false);
  const [isSendingTracking, setIsSendingTracking] = useState(false);
  const [sendingProgress, setSendingProgress] = useState(0);
  const [selectedNotificationChannels, setSelectedNotificationChannels] = useState<string[]>(["sms", "email"]);
  const [customMessage, setCustomMessage] = useState("");
  const [notificationHistory, setNotificationHistory] = useState<NotificationRecord[]>([]);
  const [showSendTrackingSuccess, setShowSendTrackingSuccess] = useState(false);
  const [lastSentChannels, setLastSentChannels] = useState<string[]>([]);

  // View details state
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [activeDetailsTab, setActiveDetailsTab] = useState("overview");
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [showImageGallery, setShowImageGallery] = useState(false);

  // Reschedule state
  const [showRescheduleDialog, setShowRescheduleDialog] = useState(false);
  const [rescheduleLoading, setRescheduleLoading] = useState(false);
  const [selectedRescheduleDate, setSelectedRescheduleDate] = useState<string>("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [rescheduleReason, setRescheduleReason] = useState<string>("");
  const [customRescheduleReason, setCustomRescheduleReason] = useState<string>("");
  const [notifyMerchant, setNotifyMerchant] = useState<boolean>(true);
  const [rescheduleHistory, setRescheduleHistory] = useState<RescheduleRecord[]>([]);

  // Order cancellation state
  const [showCancelOrderDialog, setShowCancelOrderDialog] = useState(false);
  const [cancelReason, setCancelReason] = useState<string>("");
  const [isCancelling, setIsCancelling] = useState(false);

  // Order blocking state
  const [showBlockOrderDialog, setShowBlockOrderDialog] = useState(false);
  const [blockReason, setBlockReason] = useState<string>("");
  const [isBlocking, setIsBlocking] = useState(false);

  // Auto-start timer when component mounts
  useEffect(() => {
    setIsPlaying(true);
  }, []);

  // Timer for tracking work time
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Validation functions for each step
  const isOverviewComplete = () => {
    return completedSteps.includes('overview');
  };

  const isFulfillmentComplete = () => {
    const allItemsPacked = order.items.every(item => item.status === "packed");
    const packageConfigComplete = packageType.trim() !== "" &&
                                   dimensions.trim() !== "" &&
                                   weight.trim() !== "";
    return allItemsPacked && packageConfigComplete;
  };

  const isShippingComplete = () => {
    return completedSteps.includes('shipping') && selectedDeliveryPartner !== "";
  };

  // Check if a step can be accessed
  const canAccessStep = (stepName: string) => {
    switch (stepName) {
      case 'overview':
        return true;
      case 'fulfillment':
        return isOverviewComplete();
      case 'shipping':
        return isOverviewComplete() && isFulfillmentComplete();
      case 'tracking':
        return isOverviewComplete() && isFulfillmentComplete() && isShippingComplete();
      default:
        return false;
    }
  };

  // Get step accessibility message
  const getStepLockedMessage = (stepName: string) => {
    switch (stepName) {
      case 'fulfillment':
        return 'Complete Step 1: Overview to unlock';
      case 'shipping':
        if (!isOverviewComplete()) return 'Complete Step 1: Overview to unlock';
        if (!isFulfillmentComplete()) {
          const unpacked = order.items.filter(item => item.status !== "packed").length;
          const missingConfig = [];
          if (!packageType.trim()) missingConfig.push('Package Type');
          if (!dimensions.trim()) missingConfig.push('Dimensions');
          if (!weight.trim()) missingConfig.push('Weight');

          const messages = [];
          if (unpacked > 0) messages.push(`${unpacked} item(s) need packing`);
          if (missingConfig.length > 0) messages.push(`Missing: ${missingConfig.join(', ')}`);

          return messages.join(' • ');
        }
        return 'Complete Step 2: Fulfillment to unlock';
      case 'tracking':
        if (!isOverviewComplete()) return 'Complete Step 1: Overview to unlock';
        if (!isFulfillmentComplete()) return 'Complete Step 2: Fulfillment to unlock';
        if (!isShippingComplete()) return 'Complete Step 3: Shipping to unlock';
        return 'Complete Step 3: Shipping to unlock';
      default:
        return 'Previous step must be completed';
    }
  };

  const handleItemAction = (itemId: string, action: "pick" | "pack" | "note") => {
    switch (action) {
      case "pick":
        setOrder(prev => ({
          ...prev,
          items: prev.items.map(item =>
            item.id === itemId
              ? { ...item, status: "picked", pickTime: new Date().toISOString() }
              : item
          ),
          completedItems: prev.completedItems + 1
        }));
        toast.success("Item picked successfully", {
          description: `${order.items.find(i => i.id === itemId)?.name} marked as picked`
        });
        break;
      case "pack":
        setOrder(prev => ({
          ...prev,
          items: prev.items.map(item =>
            item.id === itemId
              ? { ...item, status: "packed" }
              : item
          )
        }));
        toast.success("Item packed successfully", {
          description: `${order.items.find(i => i.id === itemId)?.name} marked as packed`
        });
        break;
      case "note":
        const item = order.items.find(i => i.id === itemId);
        if (item && itemNotes[itemId]) {
          setOrder(prev => ({
            ...prev,
            items: prev.items.map(item =>
              item.id === itemId
                ? { ...item, notes: itemNotes[itemId] }
                : item
            )
          }));
          toast.success("Note added successfully");
        }
        break;
    }
  };

  return {
    // Order state
    order,
    setOrder,
    activeTab,
    setActiveTab,
    completedSteps,
    setCompletedSteps,
    itemNotes,
    setItemNotes,
    currentItemIndex,
    setCurrentItemIndex,
    isPlaying,
    setIsPlaying,
    elapsedTime,
    setElapsedTime,

    // Print flows
    showPrintPackingSlip,
    setShowPrintPackingSlip,
    showPrintShippingLabel,
    setShowPrintShippingLabel,
    showRequestPickup,
    setShowRequestPickup,
    showShippingLabelPreview,
    setShowShippingLabelPreview,

    // Review items
    showReviewItems,
    setShowReviewItems,
    reviewNotes,
    setReviewNotes,

    // Generate label
    isGeneratingLabel,
    setIsGeneratingLabel,
    labelGenerated,
    setLabelGenerated,

    // Delivery partner
    selectedDeliveryPartner,
    setSelectedDeliveryPartner,

    // Package scanning
    showPackageScan,
    setShowPackageScan,
    isScanning,
    setIsScanning,
    scanningProgress,
    setScanningProgress,
    scanResult,
    setScanResult,

    // Signature capture
    showSignatureCapture,
    setShowSignatureCapture,
    signatureData,
    setSignatureData,
    isDrawing,
    setIsDrawing,
    signatureCanvas,
    setSignatureCanvas,
    signatureContext,
    setSignatureContext,
    signatureEmpty,
    setSignatureEmpty,

    // Package configuration
    packageType,
    setPackageType,
    dimensions,
    setDimensions,
    weight,
    setWeight,
    specialHandling,
    setSpecialHandling,

    // Dispatch order
    isDispatching,
    setIsDispatching,
    showDispatchConfirmation,
    setShowDispatchConfirmation,
    dispatchProgress,
    setDispatchProgress,
    dispatchStep,
    setDispatchStep,

    // Send tracking link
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

    // View details
    showDetailsDialog,
    setShowDetailsDialog,
    detailsLoading,
    setDetailsLoading,
    activeDetailsTab,
    setActiveDetailsTab,
    selectedImageIndex,
    setSelectedImageIndex,
    showImageGallery,
    setShowImageGallery,

    // Reschedule
    showRescheduleDialog,
    setShowRescheduleDialog,
    rescheduleLoading,
    setRescheduleLoading,
    selectedRescheduleDate,
    setSelectedRescheduleDate,
    selectedTimeSlot,
    setSelectedTimeSlot,
    rescheduleReason,
    setRescheduleReason,
    customRescheduleReason,
    setCustomRescheduleReason,
    notifyMerchant,
    setNotifyMerchant,
    rescheduleHistory,
    setRescheduleHistory,

    // Order cancellation
    showCancelOrderDialog,
    setShowCancelOrderDialog,
    cancelReason,
    setCancelReason,
    isCancelling,
    setIsCancelling,

    // Order blocking
    showBlockOrderDialog,
    setShowBlockOrderDialog,
    blockReason,
    setBlockReason,
    isBlocking,
    setIsBlocking,

    // Helper functions
    isOverviewComplete,
    isFulfillmentComplete,
    isShippingComplete,
    canAccessStep,
    getStepLockedMessage,
    handleItemAction,
  };
}
