import { useState, useEffect } from "react";
import { Package } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../ui/card";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface OrderPackingSectionProps {
  packageType: string;
  setPackageType: (value: string) => void;
  dimensions: string;
  setDimensions: (value: string) => void;
  weight: string;
  setWeight: (value: string) => void;
  specialHandling: string;
  setSpecialHandling: (value: string) => void;
}

export function OrderPackingSection({
  packageType,
  setPackageType,
  dimensions,
  setDimensions,
  weight,
  setWeight,
  specialHandling,
  setSpecialHandling
}: OrderPackingSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Package className="w-5 h-5" />
          Packing Information
        </CardTitle>
        <CardDescription className="text-xs">
          Configure packaging details and specifications
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Package Type <span className="text-red-500">*</span>
            </label>
            <Select value={packageType} onValueChange={setPackageType}>
              <SelectTrigger>
                <SelectValue placeholder="Select package type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Box">Box</SelectItem>
                <SelectItem value="Crate">Crate</SelectItem>
                <SelectItem value="Bag">Bag</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Dimensions (L x W x H) <span className="text-red-500">*</span>
            </label>
            <Input
              placeholder="e.g., 12*8*6inches"
              value={dimensions}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9x\s.]/gi, '');
                setDimensions(value);
              }}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Weight <span className="text-red-500">*</span>
            </label>
            <Input
              placeholder="e.g., 2.5lb"
              value={weight}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9.]/g, '');
                setWeight(value);
              }}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Special Handling</label>
            <Input
              placeholder="Fragile, Keep upright, etc."
              value={specialHandling}
              onChange={(e) => setSpecialHandling(e.target.value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
