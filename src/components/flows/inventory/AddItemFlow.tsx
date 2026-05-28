import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Label } from "../../ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import {
  Plus,
  Package,
  DollarSign,
  MapPin,
  FileText,
  Upload,
  Barcode,
  Hash,
  Layers,
  AlertTriangle,
  Loader2,
  ChevronDown,
  ChevronUp,
  Truck,
} from "lucide-react";
import { UserRole } from "../../../App";
import { toast } from "sonner";
import { useSuppliers, useSupplierMutations } from "../../../hooks/useSuppliers";
import type { Supplier } from "../../../api/types/suppliers.types";

interface AddItemFlowProps {
  open: boolean;
  onClose: () => void;
  currentRole: UserRole;
}

export function AddItemFlow({ open, onClose, currentRole }: AddItemFlowProps) {
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: "",
    description: "",
    supplier: "",
    warranty: "",
    cost: "",
    sellPrice: "",
    minStock: "",
    maxStock: "",
    reorderPoint: "",
    location: "",
    initialQty: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showNewSupplierForm, setShowNewSupplierForm] = useState(false);
  const [newSupplierData, setNewSupplierData] = useState({
    code: "",
    company_name: "",
    contact_name: "",
    email: "",
    phone: "",
  });
  const [isCreatingSupplier, setIsCreatingSupplier] = useState(false);

  // Fetch suppliers from API
  const { suppliers, isLoading: isSuppliersLoading } = useSuppliers({ is_active: true, page_size: 100 });
  const { createSupplier } = useSupplierMutations();

  // Reset new supplier form when dialog closes
  useEffect(() => {
    if (!open) {
      setShowNewSupplierForm(false);
      setNewSupplierData({ code: "", company_name: "", contact_name: "", email: "", phone: "" });
    }
  }, [open]);

  // When supplier select changes
  const handleSupplierChange = (value: string) => {
    if (value === "other") {
      setShowNewSupplierForm(true);
      setFormData(prev => ({ ...prev, supplier: "" }));
    } else {
      setShowNewSupplierForm(false);
      setFormData(prev => ({ ...prev, supplier: value }));
    }
  };

  // Create new supplier inline
  const handleCreateSupplier = async () => {
    if (!newSupplierData.code.trim() || !newSupplierData.company_name.trim()) {
      toast.error("Supplier Code and Company Name are required");
      return;
    }

    setIsCreatingSupplier(true);
    try {
      const created = await createSupplier({
        code: newSupplierData.code.trim(),
        company_name: newSupplierData.company_name.trim(),
        contact_name: newSupplierData.contact_name.trim() || undefined,
        email: newSupplierData.email.trim() || undefined,
        phone: newSupplierData.phone.trim() || undefined,
        is_active: true,
      });

      if (created) {
        toast.success("Supplier created", {
          description: `${created.company_name} has been added`,
        });
        // Set the newly created supplier as selected
        setFormData(prev => ({ ...prev, supplier: String(created.id) }));
        setShowNewSupplierForm(false);
        setNewSupplierData({ code: "", company_name: "", contact_name: "", email: "", phone: "" });
      }
    } catch {
      toast.error("Failed to create supplier");
    } finally {
      setIsCreatingSupplier(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log("Adding new item:", formData);
    toast.success("Item added successfully", {
      description: `${formData.name} has been added to inventory`
    });
    setIsSubmitting(false);
    onClose();
  };

  const generateSKU = () => {
    const prefix = formData.category ? formData.category.slice(0, 3).toUpperCase() : "ITM";
    const random = Math.random().toString(36).substr(2, 6).toUpperCase();
    setFormData(prev => ({ ...prev, sku: `${prefix}-${random}` }));
    toast.success("SKU generated");
  };

  const isSkuFilled = formData.sku.trim() !== "";
  const isFormValid = formData.name && formData.sku && formData.category && formData.cost && formData.minStock && formData.maxStock && formData.reorderPoint;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] p-0">
        <DialogHeader className="border-b">
          <DialogTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-primary" />
            Add Item
          </DialogTitle>
          <DialogDescription>
            Add a new inventory item to the system
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-y-auto flex-1">
          <div className="p-6 space-y-4">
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
                    <Label htmlFor="sku" className="text-sm font-medium">
                      SKU <span className="text-red-500">*</span>
                    </Label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Barcode className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="sku"
                          value={formData.sku}
                          onChange={(e) => setFormData(prev => ({ ...prev, sku: e.target.value }))}
                          placeholder="Enter or generate SKU"
                          className="pl-10 font-mono"
                          required
                        />
                      </div>
                      <Button type="button" variant="outline" onClick={generateSKU} title="Generate SKU">
                        <Hash className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">
                      Item Name <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter item name"
                        className="pl-10 disabled:cursor-not-allowed"
                        required
                        disabled={!isSkuFilled}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-sm font-medium">
                      Category <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                      disabled={!isSkuFilled}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="terminals">POS Terminals</SelectItem>
                        <SelectItem value="printers">Receipt Printers</SelectItem>
                        <SelectItem value="scanners">Barcode Scanners</SelectItem>
                        <SelectItem value="cash-drawers">Cash Drawers</SelectItem>
                        <SelectItem value="card-readers">Card Readers</SelectItem>
                        <SelectItem value="accessories">Accessories</SelectItem>
                        <SelectItem value="cables">Cables & Connectors</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="supplier" className="text-sm font-medium">Supplier</Label>
                    <Select
                      value={showNewSupplierForm ? "other" : formData.supplier}
                      onValueChange={handleSupplierChange}
                      disabled={!isSkuFilled}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={isSuppliersLoading ? "Loading suppliers..." : "Select supplier"} />
                      </SelectTrigger>
                      <SelectContent>
                        {isSuppliersLoading ? (
                          <SelectItem value="_loading" disabled>
                            <span className="flex items-center gap-2">
                              <Loader2 className="w-3 h-3 animate-spin" />
                              Loading...
                            </span>
                          </SelectItem>
                        ) : (
                          <>
                            {suppliers.map((s) => (
                              <SelectItem key={s.id} value={String(s.id)}>
                                {s.company_name}
                              </SelectItem>
                            ))}
                            {suppliers.length === 0 && (
                              <SelectItem value="_empty" disabled>
                                No suppliers available
                              </SelectItem>
                            )}
                          </>
                        )}
                        <SelectItem value="other">
                          <span className="flex items-center gap-2 text-primary font-medium">
                            <Plus className="w-3 h-3" />
                            Other (Create New)
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Inline New Supplier Form */}
                {showNewSupplierForm && (
                  <div className="border border-primary/30 bg-primary/5 rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold flex items-center gap-2 text-primary">
                        <Truck className="w-4 h-4" />
                        New Supplier Details
                      </h4>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setShowNewSupplierForm(false);
                          setFormData(prev => ({ ...prev, supplier: "" }));
                        }}
                        className="text-xs h-7"
                      >
                        Cancel
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium">
                          Supplier Code <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          value={newSupplierData.code}
                          onChange={(e) => setNewSupplierData(prev => ({ ...prev, code: e.target.value }))}
                          placeholder="e.g. SUP-001"
                          className="h-9 text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium">
                          Company Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          value={newSupplierData.company_name}
                          onChange={(e) => setNewSupplierData(prev => ({ ...prev, company_name: e.target.value }))}
                          placeholder="e.g. Acme Supplies Inc."
                          className="h-9 text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium">Contact Name</Label>
                        <Input
                          value={newSupplierData.contact_name}
                          onChange={(e) => setNewSupplierData(prev => ({ ...prev, contact_name: e.target.value }))}
                          placeholder="e.g. Jane Smith"
                          className="h-9 text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium">Email</Label>
                        <Input
                          type="email"
                          value={newSupplierData.email}
                          onChange={(e) => setNewSupplierData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="e.g. jane@acme.com"
                          className="h-9 text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium">Phone</Label>
                        <Input
                          value={newSupplierData.phone}
                          onChange={(e) => setNewSupplierData(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="e.g. +1-555-0200"
                          className="h-9 text-sm"
                        />
                      </div>
                      <div className="flex items-end">
                        <Button
                          type="button"
                          onClick={handleCreateSupplier}
                          disabled={isCreatingSupplier || !newSupplierData.code.trim() || !newSupplierData.company_name.trim()}
                          className="h-9 text-sm bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 w-full"
                        >
                          {isCreatingSupplier ? (
                            <>
                              <Loader2 className="w-3 h-3 mr-1.5 animate-spin" />
                              Creating...
                            </>
                          ) : (
                            <>
                              <Plus className="w-3 h-3 mr-1.5" />
                              Create Supplier
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-medium">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Enter item description (optional)"
                    rows={2}
                    className="resize-none"
                    disabled={!isSkuFilled}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="warranty" className="text-sm font-medium">Warranty Period</Label>
                    <Select value={formData.warranty} onValueChange={(value) => setFormData(prev => ({ ...prev, warranty: value }))} disabled={!isSkuFilled}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select warranty" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="90-days">90 Days</SelectItem>
                        <SelectItem value="6-months">6 Months</SelectItem>
                        <SelectItem value="1-year">1 Year</SelectItem>
                        <SelectItem value="2-years">2 Years</SelectItem>
                        <SelectItem value="3-years">3 Years</SelectItem>
                        <SelectItem value="lifetime">Lifetime</SelectItem>
                        <SelectItem value="no-warranty">No Warranty</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-sm font-medium">Storage Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                        placeholder="e.g., Zone A, Bin 15"
                        className="pl-10 disabled:cursor-not-allowed"
                        disabled={!isSkuFilled}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pricing & Stock in two columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Pricing Information */}
              <Card className="border-border/60">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-lg flex items-center justify-center">
                      <DollarSign className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                    Pricing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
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
                        min="0"
                        value={formData.cost}
                        onChange={(e) => setFormData(prev => ({ ...prev, cost: e.target.value }))}
                        placeholder="0.00"
                        className="pl-7 disabled:cursor-not-allowed"
                        required
                        disabled={!isSkuFilled}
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
                        min="0"
                        value={formData.sellPrice}
                        onChange={(e) => setFormData(prev => ({ ...prev, sellPrice: e.target.value }))}
                        placeholder="0.00"
                        className="pl-7 disabled:cursor-not-allowed"
                        disabled={!isSkuFilled}
                      />
                    </div>
                  </div>
                  {formData.cost && formData.sellPrice && (
                    <div className="p-2 bg-muted rounded-md">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Margin:</span>
                        <span className="font-medium text-green-600">
                          {((parseFloat(formData.sellPrice) - parseFloat(formData.cost)) / parseFloat(formData.cost) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Stock Management */}
              <Card className="border-border/60">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 rounded-lg flex items-center justify-center">
                      <Layers className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                    </div>
                    Stock Levels
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="minStock" className="text-sm font-medium">
                        Min <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="minStock"
                        type="number"
                        min="0"
                        value={formData.minStock}
                        onChange={(e) => setFormData(prev => ({ ...prev, minStock: e.target.value }))}
                        placeholder="0"
                        required
                        disabled={!isSkuFilled}
                        className="disabled:cursor-not-allowed"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maxStock" className="text-sm font-medium">
                        Max <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="maxStock"
                        type="number"
                        min="0"
                        value={formData.maxStock}
                        onChange={(e) => setFormData(prev => ({ ...prev, maxStock: e.target.value }))}
                        placeholder="0"
                        required
                        disabled={!isSkuFilled}
                        className="disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reorderPoint" className="text-sm font-medium">
                      Reorder Point <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <AlertTriangle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="reorderPoint"
                        type="number"
                        min="0"
                        value={formData.reorderPoint}
                        onChange={(e) => setFormData(prev => ({ ...prev, reorderPoint: e.target.value }))}
                        placeholder="Alert when stock falls below"
                        className="pl-10 disabled:cursor-not-allowed"
                        required
                        disabled={!isSkuFilled}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="initialQty" className="text-sm font-medium">Initial Quantity</Label>
                    <Input
                      id="initialQty"
                      type="number"
                      min="0"
                      value={formData.initialQty}
                      onChange={(e) => setFormData(prev => ({ ...prev, initialQty: e.target.value }))}
                      placeholder="Starting inventory count"
                      disabled={!isSkuFilled}
                      className="disabled:cursor-not-allowed"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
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
                Adding...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
