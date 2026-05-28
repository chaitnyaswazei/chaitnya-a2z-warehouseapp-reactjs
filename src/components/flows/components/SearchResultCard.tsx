import { useState, useEffect } from "react";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader } from "../../ui/card";
import { MapPin, Package, Navigation, Clock, Map, Route } from "lucide-react";
import { SearchResult } from "../constants/locationData";
import { getStockStatusColor, getStockStatusText } from "../utils/locationUtils";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface SearchResultCardProps {
  result: SearchResult;
  onViewDetails: () => void;
  onNavigate: () => void;
}

export function SearchResultCard({ result, onViewDetails, onNavigate }: SearchResultCardProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <Card 
      className={`cursor-pointer transition-all duration-200 hover:shadow-md border ${
        result.exactMatch ? 'border-blue-300 bg-transparent dark:bg-blue-950/20' : 'border-border'
      } hover:border-blue-300`}
      onClick={onViewDetails}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-foreground truncate">{result.item.name}</h4>
              {result.exactMatch && (
                <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs">
                  Exact Match
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{result.item.sku}</p>
          </div>
          <Badge variant="outline" className={getStockStatusColor(result.item.quantity)}>
            {getStockStatusText(result.item.quantity)}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Location Details */}
          <div className="bg-muted rounded-lg p-3">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Zone:</span>
                <span className="font-medium text-foreground">{result.item.zone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Qty:</span>
                <span className="font-medium text-foreground">{result.item.quantity}</span>
              </div>
              <div className="col-span-2 font-mono text-sm bg-card rounded p-2 border">
                <strong>Location:</strong> {result.item.location}
              </div>
            </div>
          </div>

          {/* Distance and Time */}
          {result.item.distance && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Navigation className="h-3 w-3" />
                <span>{result.item.distance} away</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{result.item.walkTime} walk</span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 h-8 text-xs"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails();
              }}
            >
              <Map className="h-3 w-3 mr-1" />
              View Details
            </Button>
            <Button 
              size="sm" 
              className="flex-1 h-8 text-xs bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate();
              }}
            >
              <Route className="h-3 w-3 mr-1" />
              Navigate
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
    </AsyncDataContainer>
  );
}
