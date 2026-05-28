import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Label } from "../../ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import {
  Package,
  DollarSign,
  FileText,
  Save,
  Upload,
  Barcode,
  Calendar,
  Edit
} from "lucide-react";
import { UserRole } from "../../../App";
import { toast } from "sonner";

export interface EditItemData {
  id?: string;
  name: string;
  sku: string;
  category: string;
  inStock?: number;
  reserved?: number;
  available?: number;
  damageOutOfWarranty?: number;
  damageInWarranty?: number;
  reorderLevel?: number;
  status?: string;
  location: string;
  cost: string;
  value?: string;
}

interface EditItemFlowProps {
  open: boolean;
  onClose: () => void;
  currentRole: UserRole;
  item?: EditItemData | null;
  onSave?: (item: EditItemData) => void;
}

export function EditItemFlow({ open, onClose, currentRole, item, onSave }: EditItemFlowProps) {
  const [formData, setFormData] = useState({
    name: item?.name || "POS Terminal Pro",
    sku: item?.sku || "PT-PRO-2024",
    category: item?.category?.toLowerCase() || "terminals",
    description: "",
    supplier: "clover",
    warranty: "2-years",
    cost: item?.cost?.replace("$", "").replace(",", "") || "450.00",
    sellPrice: "599.99",
    minStock: "20",
    maxStock: "100",
    reorderPoint: item?.reorderLevel?.toString() || "25",
    location: item?.location || "A-1-B-15",
    orderReceivedDate: "2024-01-15",
    qty: item?.inStock?.toString() || "50",
    receivedBy: "john-smith",
    damageOutOfWarranty: item?.damageOutOfWarranty?.toString() || "0",
    damageInWarranty: item?.damageInWarranty?.toString() || "0"
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset form data when item changes
  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name || "",
        sku: item.sku || "",
        category: item.category?.toLowerCase() || "terminals",
        description: "",
        supplier: "clover",
        warranty: "2-years",
        cost: item.cost?.replace("$", "").replace(",", "") || "",
        sellPrice: "599.99",
        minStock: "20",
        maxStock: "100",
        reorderPoint: item.reorderLevel?.toString() || "",
        location: item.location || "",
        orderReceivedDate: "2024-01-15",
        qty: item.inStock?.toString() || "",
        receivedBy: "john-smith",
        damageOutOfWarranty: item.damageOutOfWarranty?.toString() || "0",
        damageInWarranty: item.damageInWarranty?.toString() || "0"
      });
    }
  }, [item]);

  const handleSubmit = async () => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const updatedItem: EditItemData = {
      ...item,
      id: item?.id,
      name: formData.name,
      sku: formData.sku,
      category: formData.category.charAt(0).toUpperCase() + formData.category.slice(1),
      location: formData.location,
      cost: `$${parseFloat(formData.cost).toFixed(2)}`,
      reorderLevel: parseInt(formData.reorderPoint) || 0,
      inStock: parseInt(formData.qty) || 0,
      damageOutOfWarranty: parseInt(formData.damageOutOfWarranty) || 0,
      damageInWarranty: parseInt(formData.damageInWarranty) || 0
    };

    if (onSave) {
      onSave(updatedItem);
    }

    toast.success("Item updated successfully", {
      description: `${formData.name} has been updated`
    });
    setIsSubmitting(false);
    onClose();
  };

  const generateSKU = () => {
    const prefix = formData.category.slice(0, 3).toUpperCase();
    const random = Math.random().toString(36).substr(2, 6).toUpperCase();
    setFormData(prev => ({ ...prev, sku: `${prefix}-${random}` }));
    toast.success("SKU generated");
  };

  const isFormValid = formData.name && formData.sku && formData.category && formData.orderReceivedDate && formData.qty && formData.receivedBy;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] p-0">
        <DialogHeader className="border-b">
          <DialogTitle className="flex items-center gap-2">
            <Edit className="w-5 h-5 text-primary" />
            Edit Item
          </DialogTitle>
          <DialogDescription>
            Update inventory item details
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-y-auto flex-1">
          <div className="p-6 space-y-6">
            {/* Basic Information */}
            <Card className="border-border/60">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
                    <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  Basic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">
                      Item Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter item name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-sm font-medium">
                      Category <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="terminals">POS Terminals</SelectItem>
                        <SelectItem value="printers">Receipt Printers</SelectItem>
                        <SelectItem value="scanners">Barcode Scanners</SelectItem>
                        <SelectItem value="cash-drawers">Cash Drawers</SelectItem>
                        <SelectItem value="accessories">Accessories</SelectItem>
                        <SelectItem value="cables">Cables</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sku" className="text-sm font-medium">
                      SKU <span className="text-red-500">*</span>
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="sku"
                        value={formData.sku}
                        onChange={(e) => setFormData(prev => ({ ...prev, sku: e.target.value }))}
                        placeholder="Enter SKU"
                        className="font-mono"
                        required
                      />
                      <Button type="button" variant="outline" onClick={generateSKU}>
                        <Barcode className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="supplier" className="text-sm font-medium">Supplier</Label>
                    <Select value={formData.supplier} onValueChange={(value) => setFormData(prev => ({ ...prev, supplier: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a supplier" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="clover">Clover</SelectItem>
                        <SelectItem value="square">Square</SelectItem>
                        <SelectItem value="toast">Toast</SelectItem>
                        <SelectItem value="shopify">Shopify</SelectItem>
                        <SelectItem value="lightspeed">Lightspeed</SelectItem>
                        <SelectItem value="revel">Revel Systems</SelectItem>
                        <SelectItem value="pos-nation">POSitouch</SelectItem>
                        <SelectItem value="ncr">NCR</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-medium">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Enter item description"
                    rows={2}
                    className="resize-none"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="warranty" className="text-sm font-medium">Warranty Period</Label>
                  <Select value={formData.warranty} onValueChange={(value) => setFormData(prev => ({ ...prev, warranty: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select warranty period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="90-days">90 Days</SelectItem>
                      <SelectItem value="6-months">6 Months</SelectItem>
                      <SelectItem value="1-year">1 Year</SelectItem>
                      <SelectItem value="2-years">2 Years</SelectItem>
                      <SelectItem value="3-years">3 Years</SelectItem>
                      <SelectItem value="5-years">5 Years</SelectItem>
                      <SelectItem value="lifetime">Lifetime</SelectItem>
                      <SelectItem value="no-warranty">No Warranty</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Pricing Information */}
            <Card className="border-border/60">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-4 w-4 text-green-600 dark:text-green-400" />
                  </div>
                  Pricing & Cost
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cost" className="text-sm font-medium">
                    Unit Cost <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                    <Input
                      id="cost"
                      type="number"
                      step="0.01"
                      value={formData.cost}
                      onChange={(e) => setFormData(prev => ({ ...prev, cost: e.target.value }))}
                      placeholder="0.00"
                      className="pl-7"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sellPrice" className="text-sm font-medium">Sell Price</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                    <Input
                      id="sellPrice"
                      type="number"
                      step="0.01"
                      value={formData.sellPrice}
                      onChange={(e) => setFormData(prev => ({ ...prev, sellPrice: e.target.value }))}
                      placeholder="0.00"
                      className="pl-7"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Receiving Information */}
            <Card className="border-border/60">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 rounded-lg flex items-center justify-center">
                    <Calendar className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  Receiving Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="orderReceivedDate" className="text-sm font-medium">
                      Received Date <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="orderReceivedDate"
                      type="date"
                      value={formData.orderReceivedDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, orderReceivedDate: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="qty" className="text-sm font-medium">
                      Quantity <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="qty"
                      type="number"
                      value={formData.qty}
                      onChange={(e) => setFormData(prev => ({ ...prev, qty: e.target.value }))}
                      placeholder="0"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="receivedBy" className="text-sm font-medium">
                      Received By <span className="text-red-500">*</span>
                    </Label>
                    <Select value={formData.receivedBy} onValueChange={(value) => setFormData(prev => ({ ...prev, receivedBy: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select staff member" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="john-smith">John Smith</SelectItem>
                        <SelectItem value="sarah-johnson">Sarah Johnson</SelectItem>
                        <SelectItem value="mike-davis">Mike Davis</SelectItem>
                        <SelectItem value="lisa-brown">Lisa Brown</SelectItem>
                        <SelectItem value="alex-wilson">Alex Wilson</SelectItem>
                        <SelectItem value="current-user">Current User</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Inventory Management */}
            <Card className="border-border/60">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 rounded-lg flex items-center justify-center">
                    <Package className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                  </div>
                  Stock Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="minStock" className="text-sm font-medium">
                      Minimum Stock <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="minStock"
                      type="number"
                      value={formData.minStock}
                      onChange={(e) => setFormData(prev => ({ ...prev, minStock: e.target.value }))}
                      placeholder="0"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxStock" className="text-sm font-medium">
                      Maximum Stock <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="maxStock"
                      type="number"
                      value={formData.maxStock}
                      onChange={(e) => setFormData(prev => ({ ...prev, maxStock: e.target.value }))}
                      placeholder="0"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reorderPoint" className="text-sm font-medium">
                      Reorder Point <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="reorderPoint"
                      type="number"
                      value={formData.reorderPoint}
                      onChange={(e) => setFormData(prev => ({ ...prev, reorderPoint: e.target.value }))}
                      placeholder="0"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-sm font-medium">Storage Location</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="Zone-Aisle-Shelf-Bin (e.g., A-1-B-15)"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="flex items-center justify-end px-6 py-4 border-t">
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !isFormValid}
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
          >
            {isSubmitting ? (
              <>
                <Upload className="h-4 w-4 mr-2 animate-spin" />
                Updating Item...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
