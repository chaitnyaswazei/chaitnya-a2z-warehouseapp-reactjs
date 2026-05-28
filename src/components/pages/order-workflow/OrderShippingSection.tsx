import { useState, useEffect } from "react";
import { Truck, Clock, CheckCircle, Package, MapPin, Printer, RefreshCw } from "lucide-react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Order, DeliveryPartner, deliveryPartners } from "./types";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { getDeliveryPartnerLogo } from "./DeliveryPartnerLogos";

interface OrderShippingSectionProps {
  order: Order;
  selectedDeliveryPartner: string;
  isGeneratingLabel: boolean;
  onDeliveryPartnerChange: (partnerId: string) => void;
  onGenerateLabel: () => void;
}

export function OrderShippingSection({
  order,
  selectedDeliveryPartner,
  isGeneratingLabel,
  onDeliveryPartnerChange,
  onGenerateLabel
}: OrderShippingSectionProps) {
  const getSelectedPartner = (): DeliveryPartner => {
    return deliveryPartners.find(p => p.id === selectedDeliveryPartner) || deliveryPartners[0];
  };

  const calculateTotalShippingCost = (partner: DeliveryPartner): number => {
    const packageWeight = 2.5; // Mock package weight in lbs
    let total = partner.basePrice;

    if (partner.weightSurcharge && packageWeight > 2) {
      total += partner.weightSurcharge * Math.ceil(packageWeight - 2);
    }

    return Number(total.toFixed(2));
  };

  const selectedPartner = getSelectedPartner();
  const totalCost = calculateTotalShippingCost(selectedPartner);
  const packageWeight = 2.5;

  return (
        <CardContent>
          {/* Handover Steps */}
          <div className="space-y-4">
            {/* Select Delivery Partner */}
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg bg-transparent dark:bg-green-950/20 hover:bg-green-100 dark:hover:bg-green-950/30 dark:bg-green-950/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-500 dark:bg-green-600 rounded-full flex items-center justify-center text-white">
                    <Truck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Select Delivery Partner</h4>
                    <p className="text-sm text-muted-foreground">Choose carrier based on SLA, cost, and delivery time</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Select value={selectedDeliveryPartner} onValueChange={onDeliveryPartnerChange}>
                    <SelectTrigger className="w-48 bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {deliveryPartners.map((partner) => (
                        <SelectItem key={partner.id} value={partner.id}>
                          {partner.displayName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="flex gap-1">
                    {selectedPartner.recommended && <Badge className="bg-green-100 dark:bg-green-950/30 text-green-800 dark:text-green-400">Recommended</Badge>}
                    {selectedPartner.fastestDelivery && <Badge className="bg-blue-100 dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">Fastest</Badge>}
                    {selectedPartner.bestValue && <Badge className="bg-orange-100 dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">Best Value</Badge>}
                  </div>
                </div>
              </div>

              {/* Delivery Partner Pricing Details */}
              <div className="bg-card border rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden">
                      {getDeliveryPartnerLogo(selectedPartner.id)}
                    </div>
                    <div>
                      <h5 className="font-semibold text-foreground">{selectedPartner.name}</h5>
                      <p className="text-sm text-muted-foreground">{selectedPartner.rateType} Rate</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-baseline gap-3">
                      <div className="text-2xl font-bold text-foreground">${totalCost}</div>
                      <div className="text-sm text-muted-foreground space-y-0.5">
                        <div>Base: ${selectedPartner.basePrice}</div>
                        {(() => {
                          const weightSurcharge = selectedPartner.weightSurcharge && packageWeight > 2
                            ? (selectedPartner.weightSurcharge * Math.ceil(packageWeight - 2)).toFixed(2)
                            : null;
                          return weightSurcharge ? <div>Weight: ${weightSurcharge}</div> : null;
                        })()}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">Total Cost</p>
                  </div>
                </div>

                {/* Pricing Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-transparent dark:bg-blue-950/20 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800 dark:text-blue-400">Delivery Time</span>
                    </div>
                    <div className="text-lg font-bold text-blue-900">{selectedPartner.deliveryTime}</div>
                    <div className="text-xs text-blue-700">Expected delivery</div>
                  </div>

                  <div className="bg-transparent dark:bg-green-950/20 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-800 dark:text-green-400">SLA Compliance</span>
                    </div>
                    <div className="text-lg font-bold text-green-900">{selectedPartner.slaCompliance}%</div>
                    <div className="text-xs text-green-700">On-time delivery rate</div>
                  </div>

                  <div className="bg-transparent dark:bg-purple-950/20 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Package className="w-4 h-4 text-purple-600" />
                      <span className="text-sm font-medium text-purple-800 dark:text-purple-400">Base Rate</span>
                    </div>
                    <div className="text-lg font-bold text-purple-900">${selectedPartner.basePrice}</div>
                    <div className="text-xs text-purple-700">Standard shipping rate</div>
                  </div>
                </div>

                {/* Delivery Estimate */}
                <div className="mt-4 p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-muted-foreground">Estimated Delivery</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {new Date(Date.now() + selectedPartner.deliveryDays * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                    {selectedPartner.deliveryDays === 0 && " (Today)"}
                    {selectedPartner.deliveryDays === 1 && " (Tomorrow)"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    To: {order.merchantAddress.split(',')[0]}... • Business address
                  </p>
                </div>
              </div>
            </div>

            {/* Generate Shipping Label Section */}
            <div className={`flex items-center justify-between p-4 border rounded-lg transition-colors ${
              order.status === "pending" || order.status === "picking"
                ? "bg-muted border-border"
                : "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-950/30 dark:bg-blue-950/30"
            }`}>
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${
                  order.status === "pending" || order.status === "picking"
                    ? "bg-gray-400"
                    : "bg-blue-500 dark:bg-blue-600"
                }`}>
                  <Printer className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Generate Shipping Label</h4>
                  <p className="text-sm text-muted-foreground">
                    {order.status === "pending" || order.status === "picking"
                      ? "Complete packing before generating label"
                      : "Auto-filled from order details"}
                  </p>
                  {order.items.filter(item => item.status !== "packed").length > 0 && (
                    <p className="text-xs text-amber-600 mt-1">
                      Warning: {order.items.filter(item => item.status !== "packed").length} item(s) need packing
                    </p>
                  )}
                </div>
              </div>
              <Button
                onClick={onGenerateLabel}
                disabled={isGeneratingLabel || order.status === "pending" || order.status === "picking"}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                {isGeneratingLabel ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Printer className="w-4 h-4 mr-2" />
                    Generate Label
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
  );
}
