import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Checkbox } from "../../ui/checkbox";
import { Label } from "../../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import {
  MapPin,
  Search,
  Filter,
  Building,
  Package,
  Truck,
  AlertCircle,
  CheckCircle,
  X,
  RefreshCw,
  Map,
  Grid3X3,
  Navigation
} from "lucide-react";
import { UserRole } from "../../../App";

interface FilterLocationFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface LocationData {
  id: string;
  name: string;
  type: 'zone' | 'aisle' | 'shelf' | 'bin';
  capacity: number;
  utilization: number;
  itemCount: number;
  parent?: string;
  children?: LocationData[];
}

interface LocationFilter {
  selectedZones: string[];
  selectedAisles: string[];
  selectedShelves: string[];
  selectedBins: string[];
  includeEmpty: boolean;
  includeFull: boolean;
  minUtilization: number;
  maxUtilization: number;
  specificLocations: string[];
}

export function FilterLocationFlow({ onBack, onClose, currentRole }: FilterLocationFlowProps) {
  const [filters, setFilters] = useState<LocationFilter>({
    selectedZones: [],
    selectedAisles: [],
    selectedShelves: [],
    selectedBins: [],
    includeEmpty: false,
    includeFull: true,
    minUtilization: 0,
    maxUtilization: 100,
    specificLocations: []
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("zones");

  const zones: LocationData[] = [
    {
      id: "zone-a",
      name: "Zone A",
      type: "zone",
      capacity: 1000,
      utilization: 85,
      itemCount: 456,
      children: [
        { id: "a1", name: "Aisle A1", type: "aisle", capacity: 200, utilization: 90, itemCount: 156, parent: "zone-a" },
        { id: "a2", name: "Aisle A2", type: "aisle", capacity: 200, utilization: 75, itemCount: 120, parent: "zone-a" },
        { id: "a3", name: "Aisle A3", type: "aisle", capacity: 200, utilization: 95, itemCount: 180, parent: "zone-a" }
      ]
    },
    {
      id: "zone-b",
      name: "Zone B",
      type: "zone",
      capacity: 800,
      utilization: 60,
      itemCount: 234,
      children: [
        { id: "b1", name: "Aisle B1", type: "aisle", capacity: 150, utilization: 40, itemCount: 67, parent: "zone-b" },
        { id: "b2", name: "Aisle B2", type: "aisle", capacity: 150, utilization: 80, itemCount: 167, parent: "zone-b" }
      ]
    },
    {
      id: "zone-c",
      name: "Zone C",
      type: "zone",
      capacity: 600,
      utilization: 25,
      itemCount: 89,
      children: [
        { id: "c1", name: "Aisle C1", type: "aisle", capacity: 100, utilization: 30, itemCount: 45, parent: "zone-c" },
        { id: "c2", name: "Aisle C2", type: "aisle", capacity: 100, utilization: 20, itemCount: 44, parent: "zone-c" }
      ]
    }
  ];

  const specialAreas = [
    { id: "receiving", name: "Receiving Dock", itemCount: 123, utilization: 70 },
    { id: "shipping", name: "Shipping Area", itemCount: 89, utilization: 45 },
    { id: "quality", name: "Quality Control", itemCount: 34, utilization: 90 },
    { id: "maintenance", name: "Maintenance Bay", itemCount: 12, utilization: 15 },
    { id: "returns", name: "Returns Processing", itemCount: 56, utilization: 65 }
  ];

  const handleZoneToggle = (zoneId: string) => {
    setFilters(prev => ({
      ...prev,
      selectedZones: prev.selectedZones.includes(zoneId)
        ? prev.selectedZones.filter(id => id !== zoneId)
        : [...prev.selectedZones, zoneId]
    }));
  };

  const handleAisleToggle = (aisleId: string) => {
    setFilters(prev => ({
      ...prev,
      selectedAisles: prev.selectedAisles.includes(aisleId)
        ? prev.selectedAisles.filter(id => id !== aisleId)
        : [...prev.selectedAisles, aisleId]
    }));
  };

  const handleSpecificLocationToggle = (locationId: string) => {
    setFilters(prev => ({
      ...prev,
      specificLocations: prev.specificLocations.includes(locationId)
        ? prev.specificLocations.filter(id => id !== locationId)
        : [...prev.specificLocations, locationId]
    }));
  };

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 90) return "text-red-600 bg-transparent dark:bg-red-950/20";
    if (utilization >= 70) return "text-yellow-600 bg-transparent dark:bg-yellow-950/20";
    if (utilization >= 50) return "text-green-600 bg-transparent dark:bg-green-950/20";
    return "text-blue-600 bg-transparent dark:bg-blue-950/20";
  };

  const getTotalSelected = () => {
    return filters.selectedZones.length + 
           filters.selectedAisles.length + 
           filters.selectedShelves.length + 
           filters.selectedBins.length +
           filters.specificLocations.length;
  };

  const clearFilters = () => {
    setFilters({
      selectedZones: [],
      selectedAisles: [],
      selectedShelves: [],
      selectedBins: [],
      includeEmpty: false,
      includeFull: true,
      minUtilization: 0,
      maxUtilization: 100,
      specificLocations: []
    });
    setSearchTerm("");
  };

  const applyFilters = () => {
    console.log("Applied location filters:", filters);
    onClose();
  };

  const filteredZones = zones.filter(zone =>
    zone.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    zone.children?.some(child => 
      child.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const filteredSpecialAreas = specialAreas.filter(area =>
    area.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search locations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Selection Summary */}
      {getTotalSelected() > 0 && (
        <Card className="border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
          <CardContent className="p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-800 dark:text-blue-400">
                {getTotalSelected()} location{getTotalSelected() !== 1 ? 's' : ''} selected
              </span>
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <RefreshCw className="h-3 w-3 mr-1" />
                Clear
              </Button>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {filters.selectedZones.map(zoneId => {
                const zone = zones.find(z => z.id === zoneId);
                return zone ? (
                  <Badge key={zoneId} variant="secondary" className="text-xs">
                    {zone.name}
                  </Badge>
                ) : null;
              })}
              {filters.selectedAisles.map(aisleId => {
                const aisle = zones.flatMap(z => z.children || []).find(a => a.id === aisleId);
                return aisle ? (
                  <Badge key={aisleId} variant="outline" className="text-xs">
                    {aisle.name}
                  </Badge>
                ) : null;
              })}
              {filters.specificLocations.map(locId => {
                const location = specialAreas.find(a => a.id === locId);
                return location ? (
                  <Badge key={locId} variant="outline" className="text-xs">
                    {location.name}
                  </Badge>
                ) : null;
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="zones">Zones & Aisles</TabsTrigger>
          <TabsTrigger value="areas">Special Areas</TabsTrigger>
        </TabsList>

        <TabsContent value="zones" className="space-y-4">
          <div className="space-y-3">
            {filteredZones.map(zone => (
              <Card key={zone.id} className="overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={filters.selectedZones.includes(zone.id)}
                        onCheckedChange={() => handleZoneToggle(zone.id)}
                      />
                      <div>
                        <CardTitle className="text-base flex items-center gap-2">
                          <Building className="h-4 w-4" />
                          {zone.name}
                        </CardTitle>
                        <p className="text-xs text-muted-foreground">
                          {zone.itemCount} items • {zone.utilization}% utilized
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${getUtilizationColor(zone.utilization)}`}
                      >
                        {zone.utilization}%
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {zone.itemCount} items
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                {/* Aisles */}
                <CardContent className="pt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {zone.children?.map(aisle => (
                      <div 
                        key={aisle.id} 
                        className="flex items-center justify-between p-2 bg-muted rounded"
                      >
                        <div className="flex items-center gap-2">
                          <Checkbox
                            checked={filters.selectedAisles.includes(aisle.id)}
                            onCheckedChange={() => handleAisleToggle(aisle.id)}
                          />
                          <Label className="text-xs">{aisle.name}</Label>
                        </div>
                        <div className="flex items-center gap-1">
                          <Badge variant="outline" className="text-xs">
                            {aisle.itemCount}
                          </Badge>
                          <span className={`text-xs px-1 rounded ${getUtilizationColor(aisle.utilization)}`}>
                            {aisle.utilization}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="areas" className="space-y-4">
          <div className="space-y-3">
            {filteredSpecialAreas.map(area => (
              <Card 
                key={area.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  filters.specificLocations.includes(area.id) ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' : 'border-border'
                }`}
                onClick={() => handleSpecificLocationToggle(area.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={filters.specificLocations.includes(area.id)}
                        onChange={() => handleSpecificLocationToggle(area.id)}
                      />
                      <div>
                        <h5 className="font-medium flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {area.name}
                        </h5>
                        <p className="text-xs text-muted-foreground">
                          Specialized warehouse area
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {area.itemCount} items
                      </Badge>
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${getUtilizationColor(area.utilization)}`}
                      >
                        {area.utilization}%
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>


      </Tabs>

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
          disabled={getTotalSelected() === 0}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          <Filter className="h-4 w-4 mr-2" />
          Apply Filter ({getTotalSelected()})
        </Button>
      </div>
    </div>
  );
}
