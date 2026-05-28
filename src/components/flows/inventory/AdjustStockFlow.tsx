import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  Package,
  Plus,
  Minus,
  Save,
  AlertTriangle,
  CheckCircle
} from "lucide-react";
import { UserRole } from "../../../App";

interface AdjustStockFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function AdjustStockFlow({ onBack, onClose, currentRole }: AdjustStockFlowProps) {
  const [selectedItem, setSelectedItem] = useState({
    name: "POS Terminal Pro",
    sku: "PT-PRO-2024",
    currentStock: 45,
    location: "Zone A, Bin 15"
  });

  const [adjustment, setAdjustment] = useState(0);
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAdjustment = (value: number) => {
    setAdjustment(value);
  };

  const handleSave = () => {
    console.log("Stock adjustment:", { adjustment, reason, notes });
    onClose();
  };

  const newStock = selectedItem.currentStock + adjustment;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            {selectedItem.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">SKU:</span>
              <p>{selectedItem.sku}</p>
            </div>
            <div>
              <span className="font-medium">Location:</span>
              <p>{selectedItem.location}</p>
            </div>
            <div>
              <span className="font-medium">Current Stock:</span>
              <p className="text-2xl font-bold text-blue-600">{selectedItem.currentStock}</p>
            </div>
            <div>
              <span className="font-medium">New Stock:</span>
              <p className={`text-2xl font-bold ${newStock < 0 ? 'text-red-600' : 'text-green-600'}`}>
                {newStock}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Stock Adjustment</label>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={() => handleAdjustment(adjustment - 1)}
                  disabled={newStock <= 0}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Input
                  type="number"
                  value={adjustment}
                  onChange={(e) => handleAdjustment(parseInt(e.target.value) || 0)}
                  className="w-24 text-center"
                />
                <Button
                  variant="outline"
                  onClick={() => handleAdjustment(adjustment + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {adjustment > 0 ? `+${adjustment}` : adjustment} units
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Reason for Adjustment</label>
              <Select value={reason} onValueChange={setReason}>
                <SelectTrigger>
                  <SelectValue placeholder="Select reason..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="damaged">Damaged Items</SelectItem>
                  <SelectItem value="found">Found Stock</SelectItem>
                  <SelectItem value="lost">Lost/Missing</SelectItem>
                  <SelectItem value="received">Received Shipment</SelectItem>
                  <SelectItem value="return">Merchant Return</SelectItem>
                  <SelectItem value="correction">Count Correction</SelectItem>
                  <SelectItem value="transfer">Transfer</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Notes</label>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add additional notes about this adjustment..."
                rows={3}
              />
            </div>
          </div>

          {adjustment !== 0 && (
            <div className={`p-3 rounded-lg border ${adjustment > 0 ? 'bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800' : 'bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800'}`}>
              <div className="flex items-center gap-2">
                {adjustment > 0 ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                )}
                <span className="text-sm font-medium">
                  {adjustment > 0 ? 'Stock Increase' : 'Stock Decrease'}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                This will {adjustment > 0 ? 'add' : 'remove'} {Math.abs(adjustment)} unit(s) 
                {adjustment < 0 ? ' from' : ' to'} inventory
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex gap-3 pt-4">

        <Button 
          onClick={handleSave}
          disabled={adjustment === 0 || !reason}
          className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          <Save className="h-4 w-4 mr-2" />
          Save Adjustment
        </Button>
      </div>
    </div>
  );
}
