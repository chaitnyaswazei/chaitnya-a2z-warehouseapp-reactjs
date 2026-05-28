import { toast } from "sonner";
import { Order, DeliveryPartner, deliveryPartners } from "./types";

interface PrintResult {
  success: boolean;
  message?: string;
  timestamp?: string;
}

interface PickupRequestResult {
  success: boolean;
  confirmationNumber?: string;
  pickupTime?: string;
  message?: string;
}

export const handlePrintPackingSlipComplete = (result: PrintResult) => {
  console.log("Packing slip printed:", result);
  toast.success("Packing slip printed successfully");
};

export const handlePrintShippingLabelComplete = (result: PrintResult) => {
  console.log("Shipping label printed:", result);
  toast.success("Shipping label printed successfully");
};

export const handleRequestPickupComplete = (result: PickupRequestResult) => {
  console.log("Pickup requested:", result);
  toast.success("Pickup request submitted successfully");
};

export const handleCompleteOrder = () => {
  toast.success("Order completed successfully");
};

export const getSelectedPartner = (selectedDeliveryPartner: string): DeliveryPartner => {
  return deliveryPartners.find(p => p.id === selectedDeliveryPartner) || deliveryPartners[0];
};

export const calculateTotalShippingCost = (partner: DeliveryPartner): number => {
  const packageWeight = 2.5; // Mock package weight in lbs
  let total = partner.basePrice;

  if (partner.weightSurcharge && packageWeight > 2) {
    total += partner.weightSurcharge * Math.ceil(packageWeight - 2);
  }

  return Number(total.toFixed(2));
};

export const handleDeliveryPartnerChange = (partnerId: string, setSelectedDeliveryPartner: (id: string) => void) => {
  const previousPartner = deliveryPartners.find(p => p.id === partnerId);
  const newPartner = deliveryPartners.find(p => p.id === partnerId);

  setSelectedDeliveryPartner(partnerId);

  if (newPartner) {
    toast.info("Delivery partner updated", {
      description: `Switched to ${newPartner.name} - ${newPartner.deliveryTime} delivery for $${newPartner.basePrice}`
    });
  }
};

export const handleGenerateLabel = async (
  order: Order,
  setIsGeneratingLabel: (value: boolean) => void,
  setShowShippingLabelPreview: (value: boolean) => void
) => {
  // Validation: Check if order is ready for shipping label generation
  if (order.status === "pending" || order.status === "picking") {
    toast.error("Cannot generate shipping label", {
      description: "Order must be packed before generating shipping label"
    });
    return;
  }

  // Validation: Check if all items are packed
  const unpackedItems = order.items.filter(item => item.status !== "packed");
  if (unpackedItems.length > 0) {
    toast.error("Cannot generate shipping label", {
      description: `${unpackedItems.length} item(s) still need to be packed`
    });
    return;
  }

  setIsGeneratingLabel(true);

  try {
    // Show loading feedback
    toast.info("Generating shipping label", {
      description: "Preparing shipping information and label data..."
    });

    // Simulate brief processing delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500));

    // Open the shipping label preview
    setShowShippingLabelPreview(true);

    toast.success("Label preview ready", {
      description: "Review shipping label details before printing"
    });
  } catch (error) {
    console.error("Error generating label:", error);
    toast.error("Failed to generate label", {
      description: "Please try again or contact support if the issue persists"
    });
  } finally {
    setIsGeneratingLabel(false);
  }
};

export const validateDispatchRequirements = (
  order: Order,
  packageType: string,
  dimensions: string,
  weight: string,
  labelGenerated: boolean,
  selectedDeliveryPartner: string
): { isValid: boolean; missingRequirements: string[] } => {
  const missing: string[] = [];

  // Check package configuration (mandatory fields)
  if (!packageType.trim()) {
    missing.push("Package Type is required");
  }
  if (!dimensions.trim()) {
    missing.push("Package Dimensions are required");
  }
  if (!weight.trim()) {
    missing.push("Package Weight is required");
  }

  // Check if all items are packed
  const unpackedItems = order.items.filter(item => item.status !== "packed");
  if (unpackedItems.length > 0) {
    missing.push(`${unpackedItems.length} item(s) not yet packed`);
  }

  // Check if order is in correct status
  if (order.status === "pending" || order.status === "picking") {
    missing.push("Order must be in packing or packed status");
  }

  // Check if shipping label is generated
  if (!labelGenerated) {
    missing.push("Shipping label not generated");
  }

  // Check if signature is captured (for delivery confirmations)
  if (!order.signature && order.shippingMethod.toLowerCase().includes("signature")) {
    missing.push("Merchant signature required for this shipping method");
  }

  // Check if delivery partner is selected
  if (!selectedDeliveryPartner) {
    missing.push("Delivery partner not selected");
  }

  return {
    isValid: missing.length === 0,
    missingRequirements: missing
  };
};
