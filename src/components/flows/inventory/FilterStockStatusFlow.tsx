import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Slider } from "../../ui/slider";
import { Switch } from "../../ui/switch";
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Package,
  BarChart3,
  Filter,
  X,
  RefreshCw
} from "lucide-react";
import { UserRole } from "../../../App";

interface FilterStockStatusFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface StockStatusFilter {
  includeInStock: boolean;
  includeLowStock: boolean;
  includeOutOfStock: boolean;
  includeOverstocked: boolean;
  includeReserved: boolean;
  stockThreshold: number[];
  showCriticalOnly: boolean;
  showReorderAlerts: boolean;
  minDaysSupply: string;
  maxDaysSupply: string;
}

interface StockStatus {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  count: number;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export function FilterStockStatusFlow({ onBack, onClose, currentRole }: FilterStockStatusFlowProps) {
  const [filters, setFilters] = useState<StockStatusFilter>({
    includeInStock: true,
    includeLowStock: true,
    includeOutOfStock: false,
    includeOverstocked: false,
    includeReserved: true,
    stockThreshold: [0, 1000],
    showCriticalOnly: false,
    showReorderAlerts: true,
    minDaysSupply: "",
    maxDaysSupply: ""
  });

  const stockStatuses: StockStatus[] = [
    {
      id: "in-stock",
      name: "In Stock",
      icon: CheckCircle,
      color: "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800",
      count: 847,
      description: "Items with adequate stock levels",
      severity: "low"
    },
    {
      id: "low-stock",
      name: "Low Stock",
      icon: AlertTriangle,
      color: "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
      count: 156,
      description: "Items below reorder threshold",
      severity: "medium"
    },
    {
      id: "out-of-stock",
      name: "Out of Stock",
      icon: TrendingDown,
      color: "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800",
      count: 23,
      description: "Items with zero inventory",
      severity: "critical"
    },
    {
      id: "overstocked",
      name: "Overstocked",
      icon: TrendingUp,
      color: "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800",
      count: 89,
      description: "Items exceeding maximum stock levels",
      severity: "medium"
    },
    {
      id: "reserved",
      name: "Reserved",
      icon: Clock,
      color: "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 border-purple-200 dark:border-purple-800",
      count: 234,
      description: "Items allocated to pending orders",
      severity: "low"
    }
  ];

  const handleStatusToggle = (statusId: string) => {
    const key = `include${statusId.charAt(0).toUpperCase() + statusId.slice(1).replace('-', '')}` as keyof StockStatusFilter;
    setFilters(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getSelectedCount = () => {
    return Object.entries(filters).filter(([key, value]) => 
      key.startsWith('include') && value === true
    ).length;
  };

  const clearFilters = () => {
    setFilters({
      includeInStock: true,
      includeLowStock: true,
      includeOutOfStock: false,
      includeOverstocked: false,
      includeReserved: true,
      stockThreshold: [0, 1000],
      showCriticalOnly: false,
      showReorderAlerts: true,
      minDaysSupply: "",
      maxDaysSupply: ""
    });
  };

  const applyFilters = () => {
    console.log("Applied stock status filters:", filters);
    onClose();
  };

  const handlePresetFilter = (preset: string) => {
    switch (preset) {
      case 'critical':
        setFilters(prev => ({
          ...prev,
          includeInStock: false,
          includeLowStock: true,
          includeOutOfStock: true,
          includeOverstocked: false,
          includeReserved: false,
          showCriticalOnly: true
        }));
        break;
      case 'reorder':
        setFilters(prev => ({
          ...prev,
          includeInStock: false,
          includeLowStock: true,
          includeOutOfStock: true,
          includeOverstocked: false,
          includeReserved: false,
          showReorderAlerts: true
        }));
        break;
      case 'available':
        setFilters(prev => ({
          ...prev,
          includeInStock: true,
          includeLowStock: false,
          includeOutOfStock: false,
          includeOverstocked: false,
          includeReserved: false
        }));
        break;
      case 'all':
        setFilters(prev => ({
          ...prev,
          includeInStock: true,
          includeLowStock: true,
          includeOutOfStock: true,
          includeOverstocked: true,
          includeReserved: true
        }));
        break;
    }
  };

  return (
    <div className="space-y-6">
      {/* Stock Status Selection */}
      <div className="space-y-3">
        <h4 className="font-medium text-foreground">Stock Status Types</h4>
        {stockStatuses.map(status => {
          const StatusIcon = status.icon;
          const isSelected = filters[`include${status.id.charAt(0).toUpperCase() + status.id.slice(1).replace('-', '')}` as keyof StockStatusFilter] as boolean;
          
          return (
            <Card 
              key={status.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                isSelected ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' : 'border-border'
              }`}
              onClick={() => handleStatusToggle(status.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      isSelected ? 'bg-transparent dark:bg-blue-950/30' : 'bg-muted'
                    }`}>
                      <StatusIcon className={`h-4 w-4 ${
                        isSelected ? 'text-blue-600' : 'text-muted-foreground'
                      }`} />
                    </div>
                    <div>
                      <h5 className="font-medium">{status.name}</h5>
                      <p className="text-xs text-muted-foreground">{status.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {status.count} items
                    </Badge>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${
                        status.severity === 'critical' ? 'border-red-300 text-red-700' :
                        status.severity === 'high' ? 'border-orange-300 text-orange-700' :
                        status.severity === 'medium' ? 'border-yellow-300 text-yellow-700' :
                        'border-green-300 text-green-700'
                      }`}
                    >
                      {status.severity}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Stock Quantity Range */}




      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Cancel
        </Button>
        <Button variant="outline" onClick={clearFilters} className="flex-1">
          <RefreshCw className="h-4 w-4 mr-2" />
          Reset
        </Button>
        <Button 
          onClick={applyFilters}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          <Filter className="h-4 w-4 mr-2" />
          Apply Filter ({getSelectedCount()})
        </Button>
      </div>
    </div>
  );
}
