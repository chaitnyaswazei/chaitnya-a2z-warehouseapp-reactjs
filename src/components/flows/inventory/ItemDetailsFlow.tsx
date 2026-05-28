import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Separator } from "../../ui/separator";
import {
  Package,
  MapPin,
  DollarSign,
  Calendar,
  User,
  Barcode,
  FileText,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Truck,
  Shield
} from "lucide-react";
import { UserRole } from "../../../App";

interface ItemMovement {
  date: string;
  type: string;
  quantity: number;
  user: string;
  location?: string;
  reference?: string;
}

interface ItemDetails {
  id: string;
  name: string;
  sku: string;
  category: string;
  description?: string;
  supplier?: string;
  warranty?: string;
  barcode?: string;
  location: string;
  currentStock: number;
  minThreshold?: number;
  maxThreshold?: number;
  reorderPoint?: number;
  costPerUnit?: number;
  status: string;
  movements?: ItemMovement[];
}

interface ItemDetailsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  item?: ItemDetails;
}

export function ItemDetailsFlow({ onBack, onClose, currentRole, item }: ItemDetailsFlowProps) {
  // Mock item data - in real app this would come from props or API
  const itemData = item || {
    id: "ITM-001",
    name: "POS Terminal Pro X1",
    sku: "PT-PRO-X1-2024",
    category: "terminals",
    description: "Professional POS terminal with 15.6\" touch screen, integrated payment processing, and advanced inventory management capabilities",
    supplier: "Clover",
    warranty: "2-years",
    cost: 450.00,
    sellPrice: 599.99,
    currentStock: 45,
    minStock: 20,
    maxStock: 100,
    reorderPoint: 25,
    location: "A-1-B-15",
    receivedDate: "2024-01-15",
    receivedBy: "John Smith",
    status: "In Stock",
    lastUpdated: "2024-01-20",
    totalValue: 20250.00,
    averageMovement: 12,
    lastMovement: "2024-01-18",
    movements: [
      { date: "2024-01-18", type: "out", quantity: 5, reason: "Order #ORD-456" },
      { date: "2024-01-15", type: "in", quantity: 50, reason: "Purchase Order #PO-123" },
      { date: "2024-01-10", type: "out", quantity: 3, reason: "Order #ORD-455" }
    ]
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'in stock':
        return <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">In Stock</Badge>;
      case 'low stock':
        return <Badge className="bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400">Low Stock</Badge>;
      case 'out of stock':
        return <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">Out of Stock</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getMovementIcon = (type: string) => {
    return type === 'in' ? 
      <TrendingUp className="w-4 h-4 text-green-600" /> : 
      <TrendingDown className="w-4 h-4 text-red-600" />;
  };

  return (
    <div className="space-y-8 max-w-full overflow-hidden">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-semibold mb-3 text-foreground truncate">{itemData.name}</h2>
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <span className="font-medium">SKU:</span> 
              <span className="font-mono">{itemData.sku}</span>
            </span>
            <Separator orientation="vertical" className="h-4 hidden sm:block" />
            <span className="inline-flex items-center gap-1">
              <span className="font-medium">ID:</span> 
              <span className="font-mono">{itemData.id}</span>
            </span>
            <Separator orientation="vertical" className="h-4 hidden sm:block" />
            {getStatusBadge(itemData.status)}
          </div>
        </div>

      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card className="border border-border shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-muted-foreground mb-2">Current Stock</p>
                <p className="text-2xl font-bold text-foreground truncate">{itemData.currentStock}</p>
                <p className="text-xs text-muted-foreground mt-1">units</p>
              </div>
              <div className="flex-shrink-0 ml-4">
                <Package className="w-10 h-10 text-[#568EF5]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-muted-foreground mb-2">Total Value</p>
                <p className="text-2xl font-bold text-foreground truncate">${itemData.totalValue.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">inventory value</p>
              </div>
              <div className="flex-shrink-0 ml-4">
                <DollarSign className="w-10 h-10 text-emerald-500" />
              </div>
            </div>
          </CardContent>
        </Card>


      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Basic Information Card */}
        <Card className="border border-border shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="h-5 w-5 text-[#568EF5]" />
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Name</label>
                <p className="text-sm text-foreground break-words">{itemData.name}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">SKU</label>
                <p className="text-sm text-foreground flex items-center gap-2">
                  <Barcode className="w-4 h-4 text-muted-foreground" />
                  <span className="font-mono">{itemData.sku}</span>
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Category</label>
                <p className="text-sm text-foreground capitalize">{itemData.category.replace('-', ' ')}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Supplier</label>
                <p className="text-sm text-foreground flex items-center gap-2">
                  <Truck className="w-4 h-4 text-muted-foreground" />
                  <span className="truncate">{itemData.supplier}</span>
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-muted-foreground">Description</label>
              <p className="text-sm text-foreground leading-relaxed">{itemData.description}</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-muted-foreground">Warranty</label>
              <p className="text-sm text-foreground flex items-center gap-2">
                <Shield className="w-4 h-4 text-muted-foreground" />
                <span>{itemData.warranty}</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Pricing & Stock Card */}
        <Card className="border border-border shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <DollarSign className="h-5 w-5 text-emerald-500" />
              Pricing & Stock Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Unit Cost</label>
                <p className="text-sm text-foreground font-mono">${itemData.cost.toFixed(2)}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Sell Price</label>
                <p className="text-sm text-foreground font-mono">${itemData.sellPrice.toFixed(2)}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Current Stock</label>
                <p className="text-sm text-foreground font-semibold">{itemData.currentStock} units</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Total Value</label>
                <p className="text-sm text-foreground font-semibold">${itemData.totalValue.toLocaleString()}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Min Stock</label>
                <p className="text-sm text-foreground">{itemData.minStock} units</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Max Stock</label>
                <p className="text-sm text-foreground">{itemData.maxStock} units</p>
              </div>
            </div>
            <div className="p-4 bg-transparent dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-semibold text-orange-800 dark:text-orange-400">Reorder Alert</span>
              </div>
              <p className="text-sm text-orange-700">
                Reorder when stock reaches {itemData.reorderPoint} units
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Receiving Information Card */}
        <Card className="border border-border shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Calendar className="h-5 w-5 text-blue-500" />
              Receiving Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Received Date</label>
                <p className="text-sm text-foreground">{itemData.receivedDate}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Received By</label>
                <p className="text-sm text-foreground flex items-center gap-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="truncate">{itemData.receivedBy}</span>
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Storage Location</label>
                <p className="text-sm text-foreground flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="truncate">{itemData.location}</span>
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground">Last Movement</label>
                <p className="text-sm text-foreground">{itemData.lastMovement}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Movements Card */}
        <Card className="border border-border shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Clock className="h-5 w-5 text-purple-500" />
              Recent Stock Movements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {itemData.movements.map((movement: ItemMovement, index: number) => (
                <div key={index} className="flex items-center justify-between p-4 bg-muted rounded-lg border border-border">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="flex-shrink-0">
                      {getMovementIcon(movement.type)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground truncate">
                        {movement.type === 'in' ? 'Stock In' : 'Stock Out'}: {movement.quantity} units
                      </p>
                      <p className="text-xs text-muted-foreground truncate">{movement.reason}</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 ml-4">
                    <div className="text-xs text-muted-foreground whitespace-nowrap">
                      {movement.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
