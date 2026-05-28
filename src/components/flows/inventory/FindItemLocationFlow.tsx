import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { ScrollArea } from "../../ui/scroll-area";
import { Search, Package, Scan, RefreshCw } from "lucide-react";
import { UserRole } from "../../../App";
import { LocationItem, SearchResult } from "../constants/locationData";
import { searchItems } from "../utils/locationUtils";
import { SearchResultCard } from "../components/SearchResultCard";
import { WarehouseMap } from "../components/WarehouseMap";
import { SuccessConfirmation } from "../components/SuccessConfirmation";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface FindItemLocationFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function FindItemLocationFlow({ onBack, onClose, currentRole }: FindItemLocationFlowProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedItem, setSelectedItem] = useState<LocationItem | null>(null);
  const [showMap, setShowMap] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [foundItem, setFoundItem] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setError(null);
      return;
    }

    setIsSearching(true);
    setError(null);
    try {
      const results = await searchItems(query);
      setSearchResults(results);
    } catch (err) {
      console.error("Search failed:", err);
      setError(err instanceof Error ? err : new Error("Search failed"));
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      handleSearch(searchTerm);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const handleStartNavigation = async (item: LocationItem) => {
    setIsNavigating(true);
    setSelectedItem(item);
    
    // Simulate navigation start
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsNavigating(false);
    setShowMap(true);
  };

  const handleMarkAsFound = () => {
    setFoundItem(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  const handleBackToSearch = () => {
    setShowMap(false);
    setSelectedItem(null);
  };

  // Show success confirmation
  if (foundItem) {
    return <SuccessConfirmation itemName={selectedItem?.name} />;
  }

  // Show navigation map
  if (showMap && selectedItem) {
    return (
      <WarehouseMap
        selectedItem={selectedItem}
        onBackToSearch={handleBackToSearch}
        onMarkAsFound={handleMarkAsFound}
      />
    );
  }

  // Show navigation loading
  if (isNavigating) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-6 p-8">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center animate-pulse">
          <RefreshCw className="h-8 w-8 text-white animate-spin" />
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold text-foreground">Starting Navigation</h3>
          <p className="text-muted-foreground">Calculating optimal route to {selectedItem?.location}...</p>
        </div>
      </div>
    );
  }

  // Main search interface
  return (
    <div className="h-full flex flex-col">
      {/* Search Header */}
      <div className="p-4 border-b bg-card space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by SKU, item name, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-10"
          />
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6"
          >
            <Scan className="h-4 w-4" />
          </Button>
        </div>

        {searchTerm && (
          <div className="text-sm text-muted-foreground">
            {isSearching ? "Searching..." : `Found ${searchResults.length} results`}
          </div>
        )}
      </div>

      {/* Search Results */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          {!searchTerm ? (
            <div className="text-center py-12">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Search for Items</h3>
              <p className="text-muted-foreground mb-4">
                Enter a SKU, item name, or location to find items in the warehouse
              </p>
              <p className="text-sm text-muted-foreground">
                Tip: Scan a barcode or QR code for instant results
              </p>
            </div>
          ) : (
            <AsyncDataContainer
              isLoading={isSearching}
              isEmpty={searchResults.length === 0}
              skeletonType="list"
              skeletonCount={3}
              emptyState={{
                icon: Package,
                title: 'No Items Found',
                description: 'No items match your search criteria. Try searching with a different SKU or item name.',
                variant: 'default' as const,
              }}
            >
              <div className="space-y-3">
                {searchResults.map((result) => (
                  <SearchResultCard
                    key={result.item.id}
                    result={result}
                    onViewDetails={() => setSelectedItem(result.item)}
                    onNavigate={() => handleStartNavigation(result.item)}
                  />
                ))}
              </div>
            </AsyncDataContainer>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
