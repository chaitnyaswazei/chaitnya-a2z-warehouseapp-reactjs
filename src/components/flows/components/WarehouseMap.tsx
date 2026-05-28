import { useState, useEffect } from "react";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import { CheckCircle } from "lucide-react";
import { LocationItem } from "../constants/locationData";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface WarehouseMapProps {
  selectedItem: LocationItem;
  onBackToSearch: () => void;
  onMarkAsFound: () => void;
}

export function WarehouseMap({ selectedItem, onBackToSearch, onMarkAsFound }: WarehouseMapProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="space-y-4">
      {/* Map Header */}
      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 dark:border-blue-800">
        <div>
          <h4 className="font-semibold text-blue-900">Navigation Active</h4>
          <p className="text-sm text-blue-700">Following optimal route to {selectedItem.location}</p>
        </div>
        <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
          {selectedItem.walkTime} remaining
        </Badge>
      </div>

      {/* Simplified Warehouse Map */}
      <div className="bg-muted rounded-lg p-6 min-h-[300px] relative">
        <div className="grid grid-cols-3 gap-4 h-full">
          {/* Zone A */}
          <div className="bg-card rounded border-2 border-blue-300 p-4 relative">
            <h5 className="font-semibold text-blue-800 dark:text-blue-400 mb-2">Zone A</h5>
            <div className="space-y-2">
              <div className="h-6 bg-transparent dark:bg-blue-950/30 rounded flex items-center px-2 text-xs">
                Aisle A1
              </div>
              <div className="h-6 bg-blue-200 rounded flex items-center px-2 text-xs font-medium border-2 border-blue-500">
                Aisle A2 📍 {selectedItem.zone === "Zone A" && "YOU ARE HERE"}
              </div>
            </div>
            {selectedItem.zone === "Zone A" && (
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-transparent dark:bg-red-950/200 rounded-full animate-pulse"></div>
            )}
          </div>

          {/* Zone B */}
          <div className="bg-card rounded border p-4">
            <h5 className="font-semibold text-muted-foreground mb-2">Zone B</h5>
            <div className="space-y-2">
              <div className="h-6 bg-muted rounded flex items-center px-2 text-xs">
                Aisle B1
              </div>
              <div className="h-6 bg-muted rounded flex items-center px-2 text-xs">
                Aisle B2
              </div>
            </div>
          </div>

          {/* Zone C */}
          <div className="bg-card rounded border p-4">
            <h5 className="font-semibold text-muted-foreground mb-2">Zone C</h5>
            <div className="space-y-2">
              <div className="h-6 bg-muted rounded flex items-center px-2 text-xs">
                Aisle C1
              </div>
              <div className="h-6 bg-muted rounded flex items-center px-2 text-xs">
                Aisle C2
              </div>
            </div>
          </div>
        </div>

        {/* Path indicator */}
        <div className="absolute inset-0 pointer-events-none">
          <svg className="w-full h-full">
            <path
              d="M 50 150 Q 150 100 250 150"
              stroke="#3B82F6"
              strokeWidth="3"
              strokeDasharray="10,5"
              fill="none"
              className="animate-pulse"
            />
          </svg>
        </div>
      </div>

      {/* Navigation Instructions */}
      <Card className="border-blue-200 dark:border-blue-800">
        <CardContent className="p-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-blue-600">1</span>
              </div>
              <div>
                <p className="font-medium text-foreground">Head to {selectedItem.zone}</p>
                <p className="text-sm text-muted-foreground">Continue straight for 30 meters</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-muted-foreground">2</span>
              </div>
              <div>
                <p className="text-muted-foreground">Turn right into {selectedItem.aisle}</p>
                <p className="text-sm text-muted-foreground">Look for shelf {selectedItem.shelf}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-muted-foreground">3</span>
              </div>
              <div>
                <p className="text-muted-foreground">Locate bin {selectedItem.bin}</p>
                <p className="text-sm text-muted-foreground">Scan the QR code to confirm</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <Button
          variant="outline"
          onClick={onBackToSearch}
          className="flex-1"
        >
          Back to Search
        </Button>
        <Button
          onClick={onMarkAsFound}
          className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
        >
          <CheckCircle className="h-4 w-4 mr-2" />
          Mark as Found
        </Button>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
