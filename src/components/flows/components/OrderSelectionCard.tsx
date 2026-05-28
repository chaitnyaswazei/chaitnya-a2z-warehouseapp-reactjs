import { useState, useEffect } from "react";
import { Checkbox } from "../../ui/checkbox";
import { Badge } from "../../ui/badge";
import { Package, Clock, MapPin, Target } from "lucide-react";
import { getPriorityColor } from "../utils/taskAssignmentUtils";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface OrderForSelection {
  id: string;
  merchant: string;
  priority: string;
  items: number;
  estimatedTime: string;
  location: string;
  complexity: string;
  dueDate: string;
  value: number | string;
}

interface OrderSelectionCardProps {
  order: OrderForSelection;
  isSelected: boolean;
  onSelect: (orderId: string, checked: boolean) => void;
}

export function OrderSelectionCard({ order, isSelected, onSelect }: OrderSelectionCardProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div 
      className={`p-3 border rounded-lg transition-colors ${
        isSelected ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' : 'border-gray-200'
      }`}
    >
      <div className="flex items-start gap-3">
        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked) => onSelect(order.id, checked as boolean)}
          className="mt-1"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-foreground">{order.id}</span>
            <Badge className={`text-xs ${getPriorityColor(order.priority)}`}>
              {order.priority}
            </Badge>
          </div>
          <div className="text-sm text-muted-foreground mb-2">{order.merchant}</div>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Package className="w-3 h-3" />
              {order.items} items
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {order.estimatedTime}
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {order.location}
            </div>
            <div className="flex items-center gap-1">
              <Target className="w-3 h-3" />
              {order.complexity}
            </div>
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Due: {order.dueDate} | Value: ${order.value}
          </div>
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
