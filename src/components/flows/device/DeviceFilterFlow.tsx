import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Checkbox } from "../../ui/checkbox";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Slider } from "../../ui/slider";
import { DatePickerWithRange } from "../../ui/calendar";
import { Separator } from "../../ui/separator";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  Filter,
  ArrowLeft,
  X,
  CheckCircle,
  RotateCcw,
  Search,
  Monitor,
  Printer,
  Scan,
  CreditCard,
  MapPin,
  User,
  Calendar,
  Battery,
  Signal,
  Wifi,
  WifiOff,
  Wrench,
  XCircle,
  AlertTriangle,
  Building2,
  Settings,
  Save,
  Eye,
  Download,
  RefreshCw
} from "lucide-react";
import { UserRole } from "../../../App";

interface DeviceFilterFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface DateRange {
  from: Date;
  to: Date;
}

interface FilterCriteria {
  search: string;
  status: string[];
  type: string[];
  health: string[];
  location: string[];
  assignedTech: string[];
  merchant: string[];
  batteryRange: number[];
  signalRange: number[];
  uptimeRange: string;
  lastSeenRange: string;
  manufacturer: string[];
  firmware: string[];
  isOnline: string;
  hasIssues: boolean;
  requiresMaintenance: boolean;
  showFavorites: boolean;
  dateRange: DateRange | null;
}

export function DeviceFilterFlow({ onBack, onClose, currentRole }: DeviceFilterFlowProps) {
  const [activeSection, setActiveSection] = useState("status");
  const [hasChanges, setHasChanges] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState(0);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  
  const [filters, setFilters] = useState<FilterCriteria>({
    search: "",
    status: [],
    type: [],
    health: [],
    location: [],
    assignedTech: [],
    merchant: [],
    batteryRange: [0, 100],
    signalRange: [0, 100],
    uptimeRange: "all",
    lastSeenRange: "all",
    manufacturer: [],
    firmware: [],
    isOnline: "all",
    hasIssues: false,
    requiresMaintenance: false,
    showFavorites: false,
    dateRange: null
  });

  const deviceStatuses = [
    { value: "online", label: "Online", color: "green", icon: Wifi, count: 187 },
    { value: "offline", label: "Offline", color: "red", icon: WifiOff, count: 23 },
    { value: "maintenance", label: "Maintenance", color: "yellow", icon: Wrench, count: 12 },
    { value: "error", label: "Error", color: "red", icon: XCircle, count: 8 }
  ];

  const deviceTypes = [
    { value: "terminal", label: "POS Terminals", icon: Monitor, count: 145 },
    { value: "printer", label: "Receipt Printers", icon: Printer, count: 67 },
    { value: "scanner", label: "Barcode Scanners", icon: Scan, count: 89 },
    { value: "payment", label: "Payment Devices", icon: CreditCard, count: 43 }
  ];

  const healthStatuses = [
    { value: "healthy", label: "Healthy", color: "green", icon: CheckCircle, count: 201 },
    { value: "warning", label: "Warning", color: "yellow", icon: AlertTriangle, count: 28 },
    { value: "error", label: "Critical", color: "red", icon: XCircle, count: 15 }
  ];

  const locations = [
    { value: "zone-a", label: "Zone A", count: 89 },
    { value: "zone-b", label: "Zone B", count: 76 },
    { value: "zone-c", label: "Zone C", count: 45 },
    { value: "zone-d", label: "Zone D", count: 34 },
    { value: "mobile", label: "Mobile Units", count: 28 }
  ];

  const assignedTechs = [
    { value: "john-smith", label: "John Smith", count: 45 },
    { value: "sarah-johnson", label: "Sarah Johnson", count: 38 },
    { value: "mike-chen", label: "Mike Chen", count: 32 },
    { value: "lisa-wang", label: "Lisa Wang", count: 29 },
    { value: "unassigned", label: "Unassigned", count: 16 }
  ];

  const merchants = [
    { value: "techcorp", label: "TechCorp Solutions", count: 67 },
    { value: "quickmart", label: "Quick Mart", count: 54 },
    { value: "retail-express", label: "Retail Express", count: 43 },
    { value: "food-haven", label: "Food Haven", count: 32 },
    { value: "warehouse-central", label: "Warehouse Central", count: 24 }
  ];

  const manufacturers = [
    { value: "ingenico", label: "Ingenico", count: 89 },
    { value: "verifone", label: "Verifone", count: 67 },
    { value: "zebra", label: "Zebra", count: 45 },
    { value: "epson", label: "Epson", count: 32 },
    { value: "honeywell", label: "Honeywell", count: 21 }
  ];

  const firmwareVersions = [
    { value: "v4.0", label: "v4.0.x (Latest)", count: 145 },
    { value: "v3.2", label: "v3.2.x", count: 67 },
    { value: "v3.1", label: "v3.1.x", count: 23 },
    { value: "v2.8", label: "v2.8.x (Legacy)", count: 9 }
  ];

  const filterSections = [
    { id: "status", title: "Status", icon: Wifi },
    { id: "type", title: "Device Type", icon: Monitor },
    { id: "health", title: "Health", icon: CheckCircle },
    { id: "location", title: "Location", icon: MapPin },
    { id: "assignment", title: "Assignment", icon: User },
    { id: "merchant", title: "Merchant", icon: Building2 },
    { id: "performance", title: "Performance", icon: Battery },
    { id: "advanced", title: "Advanced", icon: Settings }
  ];

  const updateFilter = <K extends keyof FilterCriteria>(key: K, value: FilterCriteria[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const toggleArrayFilter = (key: keyof FilterCriteria, value: string) => {
    const currentArray = filters[key] as string[];
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value];
    updateFilter(key, newArray);
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      status: [],
      type: [],
      health: [],
      location: [],
      assignedTech: [],
      merchant: [],
      batteryRange: [0, 100],
      signalRange: [0, 100],
      uptimeRange: "all",
      lastSeenRange: "all",
      manufacturer: [],
      firmware: [],
      isOnline: "all",
      hasIssues: false,
      requiresMaintenance: false,
      showFavorites: false,
      dateRange: null
    });
    setHasChanges(true);
    setAppliedFilters(0);
  };

  const applyFilters = () => {
    let count = 0;
    if (filters.search) count++;
    if (filters.status.length) count++;
    if (filters.type.length) count++;
    if (filters.health.length) count++;
    if (filters.location.length) count++;
    if (filters.assignedTech.length) count++;
    if (filters.merchant.length) count++;
    if (filters.batteryRange[0] > 0 || filters.batteryRange[1] < 100) count++;
    if (filters.signalRange[0] > 0 || filters.signalRange[1] < 100) count++;
    if (filters.uptimeRange !== "all") count++;
    if (filters.lastSeenRange !== "all") count++;
    if (filters.manufacturer.length) count++;
    if (filters.firmware.length) count++;
    if (filters.isOnline !== "all") count++;
    if (filters.hasIssues) count++;
    if (filters.requiresMaintenance) count++;
    if (filters.showFavorites) count++;
    if (filters.dateRange) count++;

    setAppliedFilters(count);
    setHasChanges(false);
    // Here you would typically apply the filters to your data
  };

  const saveFilterPreset = () => {
    // Save current filter configuration as a preset
    // This would typically save to localStorage or backend
  };

  const getFilterSummary = () => {
    const summaryItems = [];
    if (filters.search) summaryItems.push(`Search: "${filters.search}"`);
    if (filters.status.length) summaryItems.push(`Status: ${filters.status.length} selected`);
    if (filters.type.length) summaryItems.push(`Type: ${filters.type.length} selected`);
    if (filters.health.length) summaryItems.push(`Health: ${filters.health.length} selected`);
    if (filters.location.length) summaryItems.push(`Location: ${filters.location.length} selected`);
    if (filters.assignedTech.length) summaryItems.push(`Assigned: ${filters.assignedTech.length} selected`);
    if (filters.merchant.length) summaryItems.push(`Merchant: ${filters.merchant.length} selected`);
    
    return summaryItems.slice(0, 3); // Show first 3 items
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Filter className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Device Filters</h1>
                <p className="text-sm text-muted-foreground">
                  Filter and search across {currentRole === "fulfillment-staff" ? "your assigned devices" : "all devices"}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {appliedFilters > 0 && (
              <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                {appliedFilters} filter{appliedFilters > 1 ? 's' : ''} applied
              </Badge>
            )}
            {hasChanges && (
              <Badge className="bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
                Unsaved changes
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Quick Search */}
      <div className="flex-shrink-0 border-b bg-muted p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            placeholder="Quick search by device name, serial, merchant, or location..."
            className="pl-10 bg-card"
          />
          {filters.search && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => updateFilter('search', '')}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
            >
              <X className="w-3 h-3" />
            </Button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex">
        {/* Filter Sidebar */}
        <div className="w-48 sm:w-56 md:w-64 border-r bg-card flex-shrink-0">
          <ScrollArea className="h-full">
            <div className="p-2 sm:p-4 space-y-1">
              {filterSections.map((section) => {
                const SectionIcon = section.icon;
                return (
                  <Button
                    key={section.id}
                    variant={activeSection === section.id ? "secondary" : "ghost"}
                    className="w-full justify-start h-auto p-2 sm:p-3"
                    onClick={() => setActiveSection(section.id)}
                  >
                    <SectionIcon className="w-4 h-4 mr-2 sm:mr-3 flex-shrink-0" />
                    <div className="text-left min-w-0">
                      <div className="text-xs sm:text-sm font-medium truncate">{section.title}</div>
                    </div>
                  </Button>
                );
              })}
            </div>
          </ScrollArea>
        </div>

        {/* Filter Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6">
              {/* Status Filters */}
              {activeSection === "status" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-foreground">Device Status</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateFilter('status', [])}
                      disabled={filters.status.length === 0}
                    >
                      Clear All
                    </Button>
                  </div>
                  <AsyncDataContainer
                    isLoading={isLoading}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {deviceStatuses.map((status: { icon: React.ComponentType<{ className?: string }>; value: string; label: string; color: string; count: number }) => {
                        const StatusIcon = status.icon;
                        const isSelected = filters.status.includes(status.value);
                        return (
                          <Card
                            key={status.value}
                            className={`cursor-pointer transition-all border-2 ${
                              isSelected 
                                ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' 
                                : 'border-border hover:border-border'
                            }`}
                            onClick={() => toggleArrayFilter('status', status.value)}
                          >
                            <CardContent className="p-3 sm:p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                                  <div className={`w-6 h-6 sm:w-8 sm:h-8 bg-${status.color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
                                    <StatusIcon className={`w-3 h-3 sm:w-4 sm:h-4 text-${status.color}-600`} />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div className="font-medium text-foreground text-sm sm:text-base truncate">{status.label}</div>
                                    <div className="text-xs text-muted-foreground truncate">{status.count} devices</div>
                                  </div>
                                </div>
                                {isSelected && (
                                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0 ml-2" />
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </AsyncDataContainer>
                </div>
              )}

              {/* Device Type Filters */}
              {activeSection === "type" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-foreground">Device Types</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateFilter('type', [])}
                      disabled={filters.type.length === 0}
                    >
                      Clear All
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {deviceTypes.map((type) => {
                      const TypeIcon = type.icon;
                      const isSelected = filters.type.includes(type.value);
                      return (
                        <Card
                          key={type.value}
                          className={`cursor-pointer transition-all border-2 ${
                            isSelected 
                              ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' 
                              : 'border-border hover:border-border'
                          }`}
                          onClick={() => toggleArrayFilter('type', type.value)}
                        >
                          <CardContent className="p-3 sm:p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                                  <TypeIcon className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="font-medium text-foreground text-sm sm:text-base truncate">{type.label}</div>
                                  <div className="text-xs sm:text-sm text-muted-foreground truncate">{type.count} devices</div>
                                </div>
                              </div>
                              {isSelected && (
                                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0 ml-2" />
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Health Status Filters */}
              {activeSection === "health" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-foreground">Health Status</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateFilter('health', [])}
                      disabled={filters.health.length === 0}
                    >
                      Clear All
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {healthStatuses.map((health) => {
                      const HealthIcon = health.icon;
                      const isSelected = filters.health.includes(health.value);
                      return (
                        <Card
                          key={health.value}
                          className={`cursor-pointer transition-all border-2 ${
                            isSelected 
                              ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' 
                              : 'border-border hover:border-border'
                          }`}
                          onClick={() => toggleArrayFilter('health', health.value)}
                        >
                          <CardContent className="p-3 sm:p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                                <div className={`w-6 h-6 sm:w-8 sm:h-8 bg-${health.color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
                                  <HealthIcon className={`w-3 h-3 sm:w-4 sm:h-4 text-${health.color}-600`} />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="font-medium text-foreground text-sm sm:text-base truncate">{health.label}</div>
                                  <div className="text-xs text-muted-foreground truncate">{health.count} devices</div>
                                </div>
                              </div>
                              {isSelected && (
                                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0 ml-2" />
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Location Filters */}
              {activeSection === "location" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-foreground">Locations</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateFilter('location', [])}
                      disabled={filters.location.length === 0}
                    >
                      Clear All
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {locations.map((location) => (
                      <div key={location.value} className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 border rounded-lg">
                        <Checkbox
                          id={location.value}
                          checked={filters.location.includes(location.value)}
                          onCheckedChange={() => toggleArrayFilter('location', location.value)}
                        />
                        <Label htmlFor={location.value} className="flex-1 cursor-pointer">
                          <div className="flex items-center justify-between min-w-0">
                            <span className="font-medium text-foreground text-sm sm:text-base truncate">{location.label}</span>
                            <Badge variant="secondary" className="text-xs flex-shrink-0 ml-2">
                              {location.count}
                            </Badge>
                          </div>
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Assignment Filters */}
              {activeSection === "assignment" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-foreground">Assigned Technicians</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateFilter('assignedTech', [])}
                      disabled={filters.assignedTech.length === 0}
                    >
                      Clear All
                    </Button>
                  </div>
                  {currentRole === "fulfillment-staff" ? (
                    <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4 text-blue-600" />
                          </div>
                          <div>
                            <div className="font-medium text-blue-900">Your Assigned Devices</div>
                            <div className="text-sm text-blue-700">Showing only devices assigned to you</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="space-y-2">
                      {assignedTechs.map((tech) => (
                        <div key={tech.value} className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 border rounded-lg">
                          <Checkbox
                            id={tech.value}
                            checked={filters.assignedTech.includes(tech.value)}
                            onCheckedChange={() => toggleArrayFilter('assignedTech', tech.value)}
                          />
                          <Label htmlFor={tech.value} className="flex-1 cursor-pointer">
                            <div className="flex items-center justify-between min-w-0">
                              <div className="flex items-center gap-2 min-w-0 flex-1">
                                <User className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                                <span className="font-medium text-foreground text-sm sm:text-base truncate">{tech.label}</span>
                              </div>
                              <Badge variant="secondary" className="text-xs flex-shrink-0 ml-2">
                                {tech.count}
                              </Badge>
                            </div>
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Merchant Filters */}
              {activeSection === "merchant" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-foreground">Merchants</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateFilter('merchant', [])}
                      disabled={filters.merchant.length === 0}
                    >
                      Clear All
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {merchants.map((merchant) => (
                      <div key={merchant.value} className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 border rounded-lg">
                        <Checkbox
                          id={merchant.value}
                          checked={filters.merchant.includes(merchant.value)}
                          onCheckedChange={() => toggleArrayFilter('merchant', merchant.value)}
                        />
                        <Label htmlFor={merchant.value} className="flex-1 cursor-pointer">
                          <div className="flex items-center justify-between min-w-0">
                            <div className="flex items-center gap-2 min-w-0 flex-1">
                              <Building2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                              <span className="font-medium text-foreground text-sm sm:text-base truncate">{merchant.label}</span>
                            </div>
                            <Badge variant="secondary" className="text-xs flex-shrink-0 ml-2">
                              {merchant.count}
                            </Badge>
                          </div>
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Performance Filters */}
              {activeSection === "performance" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-medium text-foreground">Performance Metrics</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground mb-3 block">
                        Battery Level Range
                      </Label>
                      <div className="px-3">
                        <Slider
                          value={filters.batteryRange}
                          onValueChange={(value) => updateFilter('batteryRange', value)}
                          max={100}
                          min={0}
                          step={5}
                          className="mb-2"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{filters.batteryRange[0]}%</span>
                          <span>{filters.batteryRange[1]}%</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground mb-3 block">
                        Signal Strength Range
                      </Label>
                      <div className="px-3">
                        <Slider
                          value={filters.signalRange}
                          onValueChange={(value) => updateFilter('signalRange', value)}
                          max={100}
                          min={0}
                          step={5}
                          className="mb-2"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{filters.signalRange[0]}%</span>
                          <span>{filters.signalRange[1]}%</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground mb-3 block">
                        Uptime Period
                      </Label>
                      <Select value={filters.uptimeRange} onValueChange={(value) => updateFilter('uptimeRange', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select uptime range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Devices</SelectItem>
                          <SelectItem value="1day">Less than 1 day</SelectItem>
                          <SelectItem value="1week">1-7 days</SelectItem>
                          <SelectItem value="1month">1-30 days</SelectItem>
                          <SelectItem value="3months">30+ days</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground mb-3 block">
                        Last Seen
                      </Label>
                      <Select value={filters.lastSeenRange} onValueChange={(value) => updateFilter('lastSeenRange', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select time range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Devices</SelectItem>
                          <SelectItem value="5min">Last 5 minutes</SelectItem>
                          <SelectItem value="1hour">Last hour</SelectItem>
                          <SelectItem value="24hours">Last 24 hours</SelectItem>
                          <SelectItem value="1week">Last week</SelectItem>
                          <SelectItem value="1month">Last month</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              {/* Advanced Filters */}
              {activeSection === "advanced" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-medium text-foreground">Advanced Options</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground mb-3 block">
                        Manufacturer
                      </Label>
                      <div className="space-y-2">
                        {manufacturers.map((manufacturer) => (
                          <div key={manufacturer.value} className="flex items-center space-x-3">
                            <Checkbox
                              id={manufacturer.value}
                              checked={filters.manufacturer.includes(manufacturer.value)}
                              onCheckedChange={() => toggleArrayFilter('manufacturer', manufacturer.value)}
                            />
                            <Label htmlFor={manufacturer.value} className="flex-1 cursor-pointer flex items-center justify-between">
                              <span className="text-sm">{manufacturer.label}</span>
                              <Badge variant="outline" className="text-xs">
                                {manufacturer.count}
                              </Badge>
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground mb-3 block">
                        Firmware Version
                      </Label>
                      <div className="space-y-2">
                        {firmwareVersions.map((firmware) => (
                          <div key={firmware.value} className="flex items-center space-x-3">
                            <Checkbox
                              id={firmware.value}
                              checked={filters.firmware.includes(firmware.value)}
                              onCheckedChange={() => toggleArrayFilter('firmware', firmware.value)}
                            />
                            <Label htmlFor={firmware.value} className="flex-1 cursor-pointer flex items-center justify-between">
                              <span className="text-sm">{firmware.label}</span>
                              <Badge variant="outline" className="text-xs">
                                {firmware.count}
                              </Badge>
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="hasIssues"
                          checked={filters.hasIssues}
                          onCheckedChange={(checked) => updateFilter('hasIssues', Boolean(checked))}
                        />
                        <Label htmlFor="hasIssues" className="text-sm font-medium text-foreground">
                          Only show devices with active issues
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="requiresMaintenance"
                          checked={filters.requiresMaintenance}
                          onCheckedChange={(checked) => updateFilter('requiresMaintenance', Boolean(checked))}
                        />
                        <Label htmlFor="requiresMaintenance" className="text-sm font-medium text-foreground">
                          Only show devices requiring maintenance
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="showFavorites"
                          checked={filters.showFavorites}
                          onCheckedChange={(checked) => updateFilter('showFavorites', Boolean(checked))}
                        />
                        <Label htmlFor="showFavorites" className="text-sm font-medium text-foreground">
                          Only show favorite devices
                        </Label>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Applied Filters Summary */}
      {appliedFilters > 0 && (
        <div className="flex-shrink-0 border-t p-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">Active Filters:</h4>
              <div className="flex flex-wrap gap-2">
                {getFilterSummary().map((item, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {item}
                  </Badge>
                ))}
                {getFilterSummary().length < appliedFilters && (
                  <Badge variant="secondary" className="text-xs">
                    +{appliedFilters - getFilterSummary().length} more
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Actions */}
      <div className="flex-shrink-0 border-t bg-card p-4">
        <div className="flex flex-wrap gap-2 sm:gap-3">
          <Button variant="outline" onClick={clearFilters}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Clear All
          </Button>
          <Button variant="outline" onClick={saveFilterPreset}>
            <Save className="w-4 h-4 mr-2" />
            Save Preset
          </Button>
          <Button variant="outline" onClick={onBack}>
            Cancel
          </Button>
          <Button 
            className="flex-1 min-w-0 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            onClick={applyFilters}
            disabled={!hasChanges && appliedFilters === 0}
          >
            <Eye className="w-4 h-4 mr-1 sm:mr-2 flex-shrink-0" />
            <span className="truncate">Apply Filters {hasChanges && '(Unsaved)'}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
