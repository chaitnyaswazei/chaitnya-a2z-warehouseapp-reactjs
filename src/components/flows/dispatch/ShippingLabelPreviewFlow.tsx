import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { Card, CardContent } from "../../ui/card";
import {
  Printer,
  Download,
  Package,
  Truck,
  Calendar,
  Weight,
  Ruler,
  Copy,
  Check,
  AlertTriangle,
  Box
} from "lucide-react";
import { toast } from "sonner";

interface ShippingLabelPreviewFlowProps {
  open: boolean;
  onClose: () => void;
  onLabelPrinted?: () => void;
  order: {
    id: string;
    merchantName: string;
    merchantAddress: string;
    merchantPhone?: string;
    merchantEmail?: string;
    totalItems: number;
    priority: string;
    carrier?: string;
    serviceLevel?: string;
    trackingNumber?: string;
    weight?: string;
    dimensions?: string;
    packageType?: string;
    specialHandling?: string[];
  };
}

export function ShippingLabelPreviewFlow({
  open,
  onClose,
  onLabelPrinted,
  order
}: ShippingLabelPreviewFlowProps) {
  const [isPrinting, setIsPrinting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Generate tracking number if not available
  const trackingNumber = order.trackingNumber || `TRK${order.id.replace('ORD-', '')}${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

  // Default values for label
  const carrier = order.carrier || "FedEx";
  const serviceLevel = order.serviceLevel || "Ground";
  const shipDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
  const weight = order.weight || "5.2 lbs";
  const dimensions = order.dimensions || "16 x 12 x 8 in";

  // Warehouse address (from)
  const warehouseAddress = {
    name: "A2Z POS Warehouse",
    street: "1234 Industrial Parkway",
    city: "San Francisco",
    state: "CA",
    zip: "94102",
    phone: "(415) 555-0100"
  };

  const copyTrackingNumber = () => {
    navigator.clipboard.writeText(trackingNumber);
    setCopied(true);
    toast.success("Tracking number copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    setIsPrinting(true);

    // Simulate printing
    setTimeout(() => {
      setIsPrinting(false);
      toast.success("Label Sent to Printer", {
        description: "Shipping label has been sent to the default printer."
      });
      onLabelPrinted?.();
      onClose();
    }, 1500);
  };

  const handleDownload = () => {
    setIsDownloading(true);

    // Simulate download
    setTimeout(() => {
      setIsDownloading(false);
      toast.success("Label Downloaded", {
        description: `Shipping label saved as ${order.id}_label.pdf`
      });
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b bg-muted">
          <div>
            <DialogTitle className="text-xl font-semibold">Shipping Label Preview</DialogTitle>
            <DialogDescription className="mt-1">
              Review and verify label details before printing
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="p-6 overflow-auto flex-1">
          <AsyncDataContainer isLoading={isLoading}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Label Preview */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-muted-foreground">Label Preview</h3>
                <Badge variant="secondary" className="text-xs">4" x 6"</Badge>
              </div>

              {/* Shipping Label */}
              <div className="border-2 border-black bg-white rounded-sm shadow-lg mx-auto" style={{ width: '100%', maxWidth: '384px' }}>
                {/* Carrier Header */}
                <div className="flex items-center justify-between px-3 py-2 border-b-2 border-black bg-gray-50">
                  <div className="font-bold text-lg tracking-tight">{carrier}</div>
                  <div className="text-right">
                    <div className="text-xs font-medium">{serviceLevel}</div>
                    <div className="text-[10px] text-muted-foreground">TRACKING #</div>
                  </div>
                </div>

                {/* From/To Section */}
                <div className="grid grid-cols-2 border-b-2 border-black">
                  {/* From */}
                  <div className="px-3 py-2 border-r border-black">
                    <div className="text-[10px] font-semibold text-muted-foreground mb-1">FROM:</div>
                    <div className="text-xs space-y-0.5">
                      <div className="font-semibold">{warehouseAddress.name}</div>
                      <div>{warehouseAddress.street}</div>
                      <div>{warehouseAddress.city}, {warehouseAddress.state} {warehouseAddress.zip}</div>
                      <div className="text-muted-foreground">{warehouseAddress.phone}</div>
                    </div>
                  </div>

                  {/* Ship Info */}
                  <div className="px-3 py-2">
                    <div className="text-[10px] space-y-1">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ship Date:</span>
                        <span className="font-medium">{shipDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Weight:</span>
                        <span className="font-medium">{weight}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Order:</span>
                        <span className="font-medium">{order.id}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* To Section - Main Recipient */}
                <div className="px-3 py-3 border-b-2 border-black">
                  <div className="text-[10px] font-semibold text-muted-foreground mb-1">SHIP TO:</div>
                  <div className="space-y-1">
                    <div className="font-bold text-base">{order.merchantName}</div>
                    <div className="text-sm">{order.merchantAddress}</div>
                    {order.merchantPhone && (
                      <div className="text-xs text-muted-foreground">{order.merchantPhone}</div>
                    )}
                  </div>
                  {order.specialHandling && order.specialHandling.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {order.specialHandling.map((handling, i) => (
                        <span key={i} className="inline-flex items-center px-1.5 py-0.5 bg-yellow-100 text-yellow-800 text-[10px] font-semibold rounded">
                          <AlertTriangle className="w-2.5 h-2.5 mr-0.5" />
                          {handling.toUpperCase()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Service Type Badge */}
                <div className="flex items-center justify-between px-3 py-2 border-b-2 border-black bg-black text-white">
                  <div className="font-bold text-lg">{serviceLevel.toUpperCase()}</div>
                  <div className="border-2 border-white px-3 py-1">
                    <span className="font-bold text-xl">
                      {serviceLevel === "Ground" ? "G" : serviceLevel === "Express" ? "E" : "P"}
                    </span>
                  </div>
                </div>

                {/* Main Barcode */}
                <div className="px-3 py-3 border-b border-black">
                  <div className="flex flex-col items-center">
                    <div className="w-full flex items-end justify-center gap-px" style={{ height: '60px' }}>
                      {Array.from({ length: 60 }).map((_, i) => {
                        const charCode = trackingNumber.charCodeAt(i % trackingNumber.length);
                        const seed = (charCode * (i + 1)) % 100;
                        const height = 70 + (seed % 30);
                        const width = i % 7 === 0 ? '3px' : i % 3 === 0 ? '2px' : '1px';

                        return (
                          <div
                            key={i}
                            className="bg-black"
                            style={{
                              width: width,
                              height: `${height}%`
                            }}
                          />
                        );
                      })}
                    </div>
                    <div className="mt-1 text-xs font-mono tracking-wider">{trackingNumber}</div>
                  </div>
                </div>

                {/* Bottom Section */}
                <div className="px-3 py-2 flex items-center justify-between text-[10px]">
                  <div className="text-muted-foreground">
                    <div>Ref: {order.id}</div>
                    <div>Items: {order.totalItems}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">1 of 1</div>
                    <div className="text-muted-foreground">Prepaid</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Package Details */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground">Package Details</h3>

              {/* Tracking Number Card */}
              <Card className="border-2">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">Tracking Number</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={copyTrackingNumber}
                      className="h-7 px-2"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-green-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span className="ml-1.5 text-xs">{copied ? "Copied" : "Copy"}</span>
                    </Button>
                  </div>
                  <div className="font-mono text-lg font-semibold tracking-wide">{trackingNumber}</div>
                </CardContent>
              </Card>

              {/* Shipment Info Grid */}
              <div className="grid grid-cols-2 gap-3">
                <Card>
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Truck className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Carrier</span>
                    </div>
                    <div className="font-medium">{carrier}</div>
                    <div className="text-sm text-muted-foreground">{serviceLevel}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Ship Date</span>
                    </div>
                    <div className="font-medium">{shipDate}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Weight className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Weight</span>
                    </div>
                    <div className="font-medium">{weight}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Ruler className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Dimensions</span>
                    </div>
                    <div className="font-medium text-sm">{dimensions}</div>
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Package className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Order Summary</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Order ID</span>
                      <span className="font-medium">{order.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Items</span>
                      <span className="font-medium">{order.totalItems}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Priority</span>
                      <Badge
                        variant="outline"
                        className={
                          order.priority === "high"
                            ? "bg-red-50 text-red-700 border-red-200"
                            : order.priority === "medium"
                            ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                            : "bg-gray-50 text-gray-700 border-gray-200"
                        }
                      >
                        {order.priority}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recipient Summary */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Box className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Recipient</span>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium">{order.merchantName}</div>
                    <div className="text-muted-foreground mt-1">{order.merchantAddress}</div>
                    {order.merchantPhone && (
                      <div className="text-muted-foreground mt-1">{order.merchantPhone}</div>
                    )}
                    {order.merchantEmail && (
                      <div className="text-muted-foreground">{order.merchantEmail}</div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          </AsyncDataContainer>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end px-6 py-4 border-t">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={handleDownload}
              disabled={isDownloading}
            >
              {isDownloading ? (
                <>
                  <Download className="w-4 h-4 mr-2 animate-bounce" />
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </>
              )}
            </Button>
            <Button
              onClick={handlePrint}
              disabled={isPrinting}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              {isPrinting ? (
                <>
                  <Printer className="w-4 h-4 mr-2 animate-pulse" />
                  Printing...
                </>
              ) : (
                <>
                  <Printer className="w-4 h-4 mr-2" />
                  Print Label
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
