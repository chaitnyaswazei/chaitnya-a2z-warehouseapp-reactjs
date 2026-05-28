import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Search, 
  Package, 
  MapPin, 
  Eye, 
  CheckCircle,
  AlertTriangle,
  Clock,
  TrendingDown,
  Barcode,
  Navigation,
  Star,
  History
} from "lucide-react";
import { UserRole } from "../../../App";
import { NavigateToItemFlow } from "./NavigateToItemFlow";

interface SearchItemsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface SearchResult {
  id: string;
  sku: string;
  name: string;
  category: string;
  location: string;
  zone: string;
  aisle: string;
  shelf: string;
  bin: string;
  quantity: number;
  status: 'available' | 'reserved' | 'low-stock' | 'out-of-stock';
  lastMovement: string;
  distance?: string;
  priority?: 'high' | 'medium' | 'low';
}

const mockSearchResults: SearchResult[] = [
  {
    id: "1",
    sku: "PT-PRO-2024",
    name: "POS Terminal Pro",
    category: "Terminals",
    location: "Zone A, Bin 15",
    zone: "A",
    aisle: "1",
    shelf: "B",
    bin: "15",
    quantity: 33,
    status: "available",
    lastMovement: "2 hours ago",
    distance: "45m",
    priority: "high"
  },
  {
    id: "2",
    sku: "TR-PRINT-80",
    name: "Thermal Receipt Printer",
    category: "Printers",
    location: "Zone B, Bin 03",
    zone: "B",
    aisle: "2",
    shelf: "A",
    bin: "03",
    quantity: 3,
    status: "low-stock",
    lastMovement: "1 day ago",
    distance: "67m",
    priority: "medium"
  },
  {
    id: "3",
    sku: "BC-2D-SCAN",
    name: "Barcode Scanner 2D",
    category: "Scanners",
    location: "Zone A, Bin 22",
    zone: "A",
    aisle: "2",
    shelf: "C",
    bin: "22",
    quantity: 49,
    status: "available",
    lastMovement: "4 hours ago",
    distance: "52m",
    priority: "low"
  }
];

export function SearchItemsFlow({ onBack, onClose, currentRole }: SearchItemsFlowProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<Error | null>(null);
  const [selectedItem, setSelectedItem] = useState<SearchResult | null>(null);
  const [showNavigationFlow, setShowNavigationFlow] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([
    "POS Terminal",
    "Barcode Scanner",
    "Receipt Printer"
  ]);

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    setSearchError(null);

    try {
      // Simulate API search
      await new Promise(resolve => setTimeout(resolve, 800));

      const filtered = mockSearchResults.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.sku.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      );

      setSearchResults(filtered);
      setIsSearching(false);

      // Add to search history
      if (!searchHistory.includes(query)) {
        setSearchHistory(prev => [query, ...prev.slice(0, 4)]);
      }
    } catch (err) {
      setSearchError(err as Error);
      setIsSearching(false);
    }
  };

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      handleSearch(searchQuery);
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'reserved': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'low-stock': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'out-of-stock': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available': return CheckCircle;
      case 'reserved': return Clock;
      case 'low-stock': return AlertTriangle;
      case 'out-of-stock': return TrendingDown;
      default: return Package;
    }
  };

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-muted-foreground';
    }
  };

  const handleNavigateToItem = (item: SearchResult) => {
    setSelectedItem(item);
    setShowNavigationFlow(true);
  };

  // Show navigation flow if requested
  if (showNavigationFlow && selectedItem) {
    return (
      <NavigateToItemFlow
        onBack={() => setShowNavigationFlow(false)}
        onClose={onClose}
        currentRole={currentRole}
        selectedItem={selectedItem}
      />
    );
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-white/80 backdrop-blur-sm">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-4">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Search className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Search Items</h1>
                <p className="text-sm text-muted-foreground">
                  Find items by name, SKU, or barcode scan
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="text-xs">
              Real-time search
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            {/* Search Input */}
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by item name, SKU, or scan barcode..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-12 h-12 text-base"
                  autoFocus
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <Barcode className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              {/* Search History */}
              {searchHistory.length > 0 && !searchQuery && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <History className="h-4 w-4" />
                    <span>Recent searches:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {searchHistory.map((query, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => setSearchQuery(query)}
                        className="h-8 text-xs"
                      >
                        {query}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Search Results */}
            <div className="space-y-4">
              {searchQuery && (
                <AsyncDataContainer
                  isLoading={isSearching}
                  isEmpty={!isSearching && searchResults.length === 0}
                  error={searchError}
                  skeletonType="list"
                  skeletonCount={3}
                  emptyState={{
                    icon: Package,
                    title: "No Items Found",
                    description: "Try searching with different keywords or check your spelling",
                    action: {
                      label: "Clear Search",
                      onClick: () => setSearchQuery(""),
                    },
                    variant: "default" as const,
                  }}
                  onRetry={() => handleSearch(searchQuery)}
                >
                  {searchResults.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                      Found {searchResults.length} item{searchResults.length !== 1 ? 's' : ''}
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      Real-time results
                    </Badge>
                  </div>

                  <div className="space-y-3 max-h-[calc(100vh-400px)] overflow-y-auto">
                    {searchResults.map((item) => {
                      const StatusIcon = getStatusIcon(item.status);
                      
                      return (
                        <Card 
                          key={item.id} 
                          className="hover:shadow-md transition-all duration-200 cursor-pointer border border-border hover:border-blue-300"
                          onClick={() => setSelectedItem(item)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1 min-w-0 space-y-2">
                                <div className="flex items-center gap-2">
                                  <h4 className="font-semibold text-foreground truncate">{item.name}</h4>
                                  <Badge variant="secondary" className="text-xs shrink-0">
                                    {item.sku}
                                  </Badge>
                                  {item.priority && (
                                    <Star className={`h-3 w-3 ${getPriorityColor(item.priority)}`} />
                                  )}
                                </div>
                                
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                  <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">{item.location}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Package className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">{item.quantity} available</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Navigation className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">{item.distance} away</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">{item.lastMovement}</span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <Badge className={getStatusColor(item.status)}>
                                    <StatusIcon className="h-3 w-3 mr-1" />
                                    {item.status.replace('-', ' ')}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground">{item.category}</span>
                                </div>
                              </div>

                              <div className="flex flex-col gap-2 ml-4">
                                <Button
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleNavigateToItem(item);
                                  }}
                                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                                >
                                  <Navigation className="h-3 w-3 mr-1" />
                                  Navigate
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedItem(item);
                                  }}
                                >
                                  <Eye className="h-3 w-3 mr-1" />
                                  Details
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
                  )}
                </AsyncDataContainer>
              )}
            </div>

            {/* Item Details Modal */}
            {selectedItem && !showNavigationFlow && (
              <Card className="border-2 border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{selectedItem.name}</CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedItem(null)}
                    >
                      ×
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-muted-foreground">SKU:</span>
                      <p className="text-foreground">{selectedItem.sku}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Category:</span>
                      <p className="text-foreground">{selectedItem.category}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Zone:</span>
                      <p className="text-foreground font-mono">{selectedItem.zone}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Aisle:</span>
                      <p className="text-foreground font-mono">{selectedItem.aisle}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Shelf:</span>
                      <p className="text-foreground font-mono">{selectedItem.shelf}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Bin:</span>
                      <p className="text-foreground font-mono">{selectedItem.bin}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 pt-2">
                    <Button
                      onClick={() => handleNavigateToItem(selectedItem)}
                      className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    >
                      <Navigation className="h-4 w-4 mr-2" />
                      Get Directions
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setSelectedItem(null)}
                      className="flex-1"
                    >
                      Close
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer Actions */}
      <div className="flex-shrink-0 border-t bg-white/80 backdrop-blur-sm p-4">
        <div className="flex gap-3 max-w-none mx-auto">

          <Button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
