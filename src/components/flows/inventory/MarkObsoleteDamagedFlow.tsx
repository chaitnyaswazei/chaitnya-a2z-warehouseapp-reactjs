import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Label } from "../../ui/label";
import { ScrollArea } from "../../ui/scroll-area";
import {
  AlertTriangle,
  CheckCircle,
  Package,
  XCircle,
  Info,
  Camera,
  Upload
} from "lucide-react";
import { toast } from "sonner";
import { UserRole } from "../../../App";

interface MarkObsoleteDamagedFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  itemData?: {
    id: string;
    name: string;
    sku: string;
    location: string;
    currentStock: number;
  };
}

type MarkingReason = "obsolete" | "damaged" | "";
type DamageType = "physical" | "water" | "defective" | "packaging" | "other" | "";
type DisposalMethod = "discard" | "return-supplier" | "repair" | "parts" | "";

export function MarkObsoleteDamagedFlow({ onBack, onClose, currentRole, itemData }: MarkObsoleteDamagedFlowProps) {
  const [markingReason, setMarkingReason] = useState<MarkingReason>("");
  const [damageType, setDamageType] = useState<DamageType>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [notes, setNotes] = useState("");
  const [disposalMethod, setDisposalMethod] = useState<DisposalMethod>("");
  const [photoUploaded, setPhotoUploaded] = useState(false);

  // Default item if none provided
  const item = itemData || {
    id: "INV-001",
    name: "POS Terminal Pro",
    sku: "PT-PRO-2024",
    location: "Zone A, Bin 15",
    currentStock: 45
  };

  const handleSubmit = () => {
    // Validation
    if (!markingReason) {
      toast.error("Please select a marking reason");
      return;
    }
    
    if (markingReason === "damaged" && !damageType) {
      toast.error("Please select damage type");
      return;
    }
    
    if (!disposalMethod) {
      toast.error("Please select a disposal method");
      return;
    }

    console.log("Marking item:", {
      item,
      markingReason,
      damageType,
      quantity,
      notes,
      disposalMethod,
      photoUploaded
    });
    
    toast.success(
      markingReason === "damaged" 
        ? `${quantity} unit(s) marked as damaged and removed from inventory` 
        : `${quantity} unit(s) marked as obsolete and removed from inventory`
    );
    onClose();
  };

  const canSubmit = 
    markingReason !== "" && 
    (markingReason === "damaged" ? damageType !== "" : true) &&
    quantity > 0 && 
    disposalMethod !== "";

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex-shrink-0 px-6 py-4 border-b border-border bg-gradient-to-r from-red-50 to-orange-50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-transparent dark:bg-red-950/30 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <h2 className="text-lg text-foreground">Mark Item Status</h2>
            <p className="text-sm text-muted-foreground">Mark items as obsolete or damaged</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        <ScrollArea className="h-full">
          <div className="max-w-3xl mx-auto p-6 space-y-6 pb-8">
          {/* Main Form */}
          <Card>
            <CardHeader>
              <CardTitle>Mark Item Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {/* Marking Reason */}
              <div className="space-y-2">
                <Label>Marking Reason *</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setMarkingReason("damaged")}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      markingReason === "damaged"
                        ? 'border-red-500 bg-transparent dark:bg-red-950/20'
                        : 'border-border hover:border-border bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        markingReason === "damaged" ? 'text-red-600' : 'text-muted-foreground'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-sm font-medium ${
                          markingReason === "damaged" ? 'text-red-900' : 'text-foreground'
                        }`}>
                          Damaged
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Physically damaged or defective
                        </p>
                      </div>
                      {markingReason === "damaged" && (
                        <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                      )}
                    </div>
                  </button>

                  <button
                    onClick={() => setMarkingReason("obsolete")}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      markingReason === "obsolete"
                        ? 'border-orange-500 bg-transparent dark:bg-orange-950/20'
                        : 'border-border hover:border-border bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <XCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        markingReason === "obsolete" ? 'text-orange-600' : 'text-muted-foreground'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-sm font-medium ${
                          markingReason === "obsolete" ? 'text-orange-900' : 'text-foreground'
                        }`}>
                          Discontinued
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          No longer in use
                        </p>
                      </div>
                      {markingReason === "obsolete" && (
                        <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                </div>
              </div>

              {/* Damage Type - only shown if damaged */}
              {markingReason === "damaged" && (
                <div className="space-y-2">
                  <Label htmlFor="damageType">Damage Type *</Label>
                  <Select value={damageType} onValueChange={(value) => setDamageType(value as DamageType)}>
                    <SelectTrigger id="damageType">
                      <SelectValue placeholder="Select damage type..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="physical">Physical Damage (Broken/Cracked)</SelectItem>
                      <SelectItem value="water">Water/Moisture Damage</SelectItem>
                      <SelectItem value="defective">Manufacturing Defect</SelectItem>
                      <SelectItem value="packaging">Packaging Damage</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Quantity */}
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity to Mark *</Label>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    -
                  </Button>
                  <input
                    id="quantity"
                    type="number"
                    min="1"
                    max={item.currentStock}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.min(item.currentStock, Math.max(1, parseInt(e.target.value) || 1)))}
                    className="w-24 text-center border border-border rounded-md px-3 py-2"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.min(item.currentStock, quantity + 1))}
                    disabled={quantity >= item.currentStock}
                  >
                    +
                  </Button>
                  <span className="text-sm text-muted-foreground">of {item.currentStock} available</span>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes">
                  Additional Information
                </Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    markingReason === "damaged"
                      ? "Describe the damage in detail, how it occurred, and severity..."
                      : markingReason === "obsolete"
                      ? "Explain why this item is obsolete (e.g., model discontinued, newer version available)..."
                      : "Provide detailed description..."
                  }
                  rows={4}
                />
                <p className="text-xs text-muted-foreground">
                  Optional: Add any additional notes or context
                </p>
              </div>

              {/* Photo Upload - only shown if damaged */}
              {markingReason === "damaged" && (
                <div className="space-y-2">
                  <Label>Photo Documentation (Optional)</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-4">
                    <div className="text-center">
                      {!photoUploaded ? (
                        <>
                          <Camera className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground mb-2">Upload photos of damaged item</p>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPhotoUploaded(true)}
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Upload Photos
                          </Button>
                        </>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-green-600">
                          <CheckCircle className="w-5 h-5" />
                          <span className="text-sm">Photos uploaded successfully</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Disposal Method */}
              <div className="space-y-2">
                <Label htmlFor="disposalMethod">Recommended Action *</Label>
                <Select value={disposalMethod} onValueChange={(value) => setDisposalMethod(value as DisposalMethod)}>
                  <SelectTrigger id="disposalMethod">
                    <SelectValue placeholder="Select disposal method..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="return-supplier">Return to Supplier</SelectItem>
                    <SelectItem value="discard">Dispose</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Summary - shown when reason is selected */}
              {markingReason && (
                <div className="mt-4 p-4 bg-muted rounded-lg border border-border">
                  <h4 className="text-sm font-medium text-foreground mb-3">Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Item:</span>
                      <span className="text-foreground">{item.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Reason:</span>
                      <Badge className={markingReason === "damaged" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" : "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400"}>
                        {markingReason === "damaged" ? "Damaged" : "Obsolete"}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Quantity:</span>
                      <span className="text-foreground">{quantity} unit(s)</span>
                    </div>
                    {markingReason === "damaged" && damageType && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Damage Type:</span>
                        <span className="text-foreground capitalize">{damageType.replace("-", " ")}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">New Available Stock:</span>
                      <span className="text-foreground">{item.currentStock - quantity} units</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Warning Message */}
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-amber-900">
                  This action cannot be reversed. Items will be immediately removed from available inventory.
                </p>
              </div>

              {/* Info Message */}
              <div className="p-3 rounded-lg bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-blue-900">
                  Items marked as damaged or obsolete will be moved to a separate inventory section for disposal processing.
                </p>
              </div>
            </CardContent>
          </Card>
          </div>
        </ScrollArea>
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 px-6 py-4 border-t border-border bg-muted">
        <div className="flex gap-3 max-w-3xl mx-auto">
          <Button
            variant="outline"
            onClick={onBack}
            className="flex-1"
          >
            Cancel
          </Button>
          
          <Button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
          >
            Confirm & Mark Item
          </Button>
        </div>
      </div>
    </div>
  );
}
