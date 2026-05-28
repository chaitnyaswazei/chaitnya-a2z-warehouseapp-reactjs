import { useState, useEffect } from "react";
import { UnifiedFormDialog, FormSection } from "../../ui/unified-form-dialog";
import { UserRole } from "../../../App";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface AddDeviceFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  open: boolean;
}

// Define form sections with comprehensive validation
const deviceFormSections: FormSection[] = [
  {
    id: "basic-info",
    title: "Basic Information",
    description: "Enter the essential device details for inventory tracking",
    fields: [
      {
        id: "deviceType",
        label: "Device Type",
        type: "select",
        required: true,
        options: [
          { value: "pos-terminal", label: "POS Terminal" },
          { value: "payment-device", label: "Payment Device" },
          { value: "scanner", label: "Barcode Scanner" },
          { value: "printer", label: "Receipt Printer" },
          { value: "cash-drawer", label: "Cash Drawer" },
          { value: "tablet", label: "Tablet" },
          { value: "router", label: "Router/Modem" },
          { value: "other", label: "Other" }
        ],
        width: "half",
        description: "Select the primary function of this device"
      },
      {
        id: "serialNumber",
        label: "Serial Number",
        type: "text",
        required: true,
        placeholder: "Enter device serial number",
        validation: (value) => {
          const strValue = String(value || '');
          if (strValue && strValue.length < 6) {
            return "Serial number must be at least 6 characters";
          }
          if (strValue && !/^[A-Z0-9\-]+$/i.test(strValue)) {
            return "Serial number can only contain letters, numbers, and hyphens";
          }
          return null;
        },
        width: "half",
        description: "Unique identifier from manufacturer"
      },
      {
        id: "model",
        label: "Model",
        type: "text",
        required: true,
        placeholder: "Enter device model",
        width: "half",
        description: "Device model number or name"
      },
      {
        id: "manufacturer",
        label: "Manufacturer",
        type: "select",
        required: true,
        options: [
          { value: "verifone", label: "Verifone" },
          { value: "ingenico", label: "Ingenico" },
          { value: "square", label: "Square" },
          { value: "clover", label: "Clover" },
          { value: "pax", label: "PAX Technology" },
          { value: "zebra", label: "Zebra Technologies" },
          { value: "honeywell", label: "Honeywell" },
          { value: "symbol", label: "Symbol Technologies" },
          { value: "other", label: "Other" }
        ],
        width: "half",
        description: "Device manufacturer or brand"
      }
    ]
  },
  {
    id: "assignment",
    title: "Assignment & Location",
    description: "Configure device assignment and storage location",
    fields: [
      {
        id: "merchantId",
        label: "Pre-assign to Merchant",
        type: "text",
        placeholder: "Enter merchant ID (optional)",
        description: "Leave empty if device is for general inventory",
        width: "half",
        validation: (value) => {
          const strValue = String(value || '');
          if (strValue && !/^[A-Z0-9]{6,12}$/i.test(strValue)) {
            return "Merchant ID must be 6-12 alphanumeric characters";
          }
          return null;
        }
      },
      {
        id: "locationShelf",
        label: "Storage Location",
        type: "select",
        required: true,
        options: [
          { value: "A1-01", label: "Shelf A1-01 (New Devices)" },
          { value: "A1-02", label: "Shelf A1-02 (POS Terminals)" },
          { value: "A2-01", label: "Shelf A2-01 (Payment Devices)" },
          { value: "A2-02", label: "Shelf A2-02 (Accessories)" },
          { value: "B1-01", label: "Shelf B1-01 (Refurbished)" },
          { value: "B1-02", label: "Shelf B1-02 (Testing)" },
          { value: "C1-01", label: "Shelf C1-01 (Returns)" },
          { value: "receiving", label: "Receiving Area (Temporary)" },
          { value: "testing", label: "Testing Area" },
          { value: "shipping", label: "Shipping Staging" }
        ],
        width: "half",
        description: "Where the device will be stored in the warehouse"
      },
      {
        id: "condition",
        label: "Device Condition",
        type: "select",
        required: true,
        defaultValue: "new",
        options: [
          { value: "new", label: "New - Unopened box" },
          { value: "open-box", label: "Open Box - Unused" },
          { value: "refurbished", label: "Refurbished - Restored" },
          { value: "used-excellent", label: "Used - Excellent condition" },
          { value: "used-good", label: "Used - Good condition" },
          { value: "used-fair", label: "Used - Fair condition" },
          { value: "damaged", label: "Damaged - Needs repair" },
          { value: "parts-only", label: "For Parts Only" }
        ],
        width: "half",
        description: "Current physical and functional condition"
      },
      {
        id: "priority",
        label: "Priority Level",
        type: "select",
        required: true,
        defaultValue: "medium",
        options: [
          { value: "low", label: "Low - Standard processing" },
          { value: "medium", label: "Medium - Normal priority" },
          { value: "high", label: "High - Expedited" },
          { value: "urgent", label: "Urgent - Same day" },
          { value: "critical", label: "Critical - Emergency" }
        ],
        width: "half",
        description: "Processing priority for deployment readiness"
      }
    ]
  },
  {
    id: "technical-details",
    title: "Technical Configuration",
    description: "Device specifications and configuration requirements",
    defaultExpanded: false,
    collapsible: true,
    fields: [
      {
        id: "requiresTesting",
        label: "Requires Testing",
        type: "checkbox",
        defaultValue: true,
        description: "Device needs functional testing before deployment"
      },
      {
        id: "configurationRequired",
        label: "Configuration Required",
        type: "checkbox",
        defaultValue: false,
        description: "Device needs software configuration before deployment"
      },
      {
        id: "firmwareVersion",
        label: "Firmware Version",
        type: "text",
        placeholder: "e.g., v2.1.4",
        width: "half",
        description: "Current firmware version (if known)"
      },
      {
        id: "warrantyExpiry",
        label: "Warranty Expiry Date",
        type: "date",
        width: "half",
        description: "Manufacturer warranty expiration date"
      },
      {
        id: "purchaseDate",
        label: "Purchase Date",
        type: "date",
        width: "half",
        description: "Date device was purchased (for tracking)"
      },
      {
        id: "purchasePrice",
        label: "Purchase Price",
        type: "number",
        placeholder: "0.00",
        min: 0,
        step: 0.01,
        width: "half",
        description: "Purchase cost for inventory valuation"
      },
      {
        id: "supplierInfo",
        label: "Supplier/Vendor",
        type: "text",
        placeholder: "Enter supplier name",
        width: "half",
        description: "Where the device was purchased from"
      },
      {
        id: "poNumber",
        label: "Purchase Order Number",
        type: "text",
        placeholder: "PO-2024-001",
        width: "half",
        description: "Reference purchase order number"
      },
      {
        id: "notes",
        label: "Additional Notes",
        type: "textarea",
        placeholder: "Enter any additional notes, special handling instructions, known issues, or observations...",
        description: "Include any special requirements, observed defects, or handling instructions"
      }
    ]
  }
];

export function AddDeviceFlow({ onBack, onClose, currentRole, open, onSuccess }: AddDeviceFlowProps & {onSuccess?: (data: Record<string, any>) => void}) {
  const [isLoading, setIsLoading] = useState(true);
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (data: Record<string, any>) => {
    setFormState("submitting");
    setErrorMessage("");

    try {
      // Simulate API call with realistic delay
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Simulate occasional failures for demo
          if (Math.random() > 0.9) {
            reject(new Error("Device with this serial number already exists in the system"));
          } else {
            resolve(true);
          }
        }, 2000);
      });

      console.log("Adding device:", data);
      setFormState("success");
      
      // Call onSuccess callback if provided
      if (onSuccess) {
        onSuccess(data);
      }
      
      // Auto-close after success
      setTimeout(() => {
        onClose();
        setFormState("idle");
      }, 2000);

    } catch (error) {
      setFormState("error");
      setErrorMessage(error instanceof Error ? error.message : "Failed to add device to inventory");
    }
  };

  const merchantValidation = (data: Record<string, any>) => {
    const errors: Record<string, string> = {};

    // Business logic validation
    if (data.condition === "damaged" && !data.notes) {
      errors.notes = "Please provide details about the damage in the notes section";
    }

    if (data.merchantId && data.locationShelf === "receiving") {
      errors.locationShelf = "Pre-assigned devices cannot be stored in the receiving area";
    }

    if (data.priority === "high" || data.priority === "high") {
      if (!data.notes) {
        errors.notes = "Please explain why this device requires urgent/critical priority";
      }
    }

    // Validate warranty vs purchase date
    if (data.purchaseDate && data.warrantyExpiry) {
      const purchaseDate = new Date(data.purchaseDate);
      const warrantyDate = new Date(data.warrantyExpiry);
      
      if (warrantyDate < purchaseDate) {
        errors.warrantyExpiry = "Warranty expiry cannot be before purchase date";
      }
    }

    return Object.keys(errors).length > 0 ? errors : null;
  };

  const getDialogState = () => {
    switch (formState) {
      case "submitting":
        return "loading";
      case "success":
        return "success";
      case "error":
        return "error";
      default:
        return "idle";
    }
  };

  return (
    <UnifiedFormDialog
      open={open}
      onOpenChange={onClose}
      title="Add New Device"
      description="Register a new device in the warehouse inventory management system"
      size="xl"
      sections={deviceFormSections}
      onSubmit={handleSubmit}
      onCancel={onClose}
      submitLabel="Add Device to Inventory"
      cancelLabel="Cancel"
      validateOnChange={true}
      showRequiredIndicator={true}
    />
  );
}
