import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import {
  MapPin,
  Navigation,
  Search,
  Package,
  Route,
  CheckCircle,
  Clock,
  Barcode,
  Target,
  Eye,
  History,
  Star,
  Zap,
  Activity
} from "lucide-react";
import { UserRole } from "../../../App";
import { LocateItemNavigationFlow } from "./LocateItemNavigationFlow";
import { MarkAsFoundFlow } from "./MarkAsFoundFlow";

interface LocateItemFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function LocateItemFlow({ onBack, onClose, currentRole }: LocateItemFlowProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showNavigationFlow, setShowNavigationFlow] = useState(false);
  const [showMarkAsFoundFlow, setShowMarkAsFoundFlow] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([
    "POS Terminal Pro",
    "Barcode Scanner",
    "Receipt Printer"
  ]);

  const mockItems = [
    {
      id: "1",
      name: "POS Terminal Pro",
      sku: "PT-PRO-2024",
      location: "Zone A, Bin 15",
      zone: "A",
      aisle: "1",
      shelf: "B",
      bin: "15",
      quantity: 33,
      status: "available",
      distance: "89m",
      priority: "high",
      lastSeen: "2 hours ago",
      directions: [
        "Start from main entrance",
        "Turn right towards Zone A",
        "Walk down Aisle 1",
        "Look for Shelf B"
      ]
    },
    {
      id: "2",
      name: "Thermal Receipt Printer",
      sku: "TR-PRINT-80",
      location: "Zone B, Bin 03",
      zone: "B",
      aisle: "2",
      shelf: "A",
      bin: "03",
      quantity: 8,
      status: "low-stock",
      distance: "67m",
      priority: "medium",
      lastSeen: "1 day ago",
      directions: [
        "Head to Zone B entrance",
        "Enter Aisle 2",
        "Look for Shelf A",
        "Item is in Bin 03"
      ]
    }
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Find matching item from mock data
      const foundItem = mockItems.find(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSelectedItem(foundItem || mockItems[0]);
      
      // Add to search history
      if (!searchHistory.includes(searchQuery)) {
        setSearchHistory(prev => [searchQuery, ...prev.slice(0, 4)]);
      }
    }
  };

  const handleNavigateNow = () => {
    setShowNavigationFlow(true);
  };

  const handleMarkAsFound = () => {
    setShowMarkAsFoundFlow(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'low-stock': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'out-of-stock': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-muted-foreground';
    }
  };

  // Show navigation flow if requested
  if (showNavigationFlow && selectedItem) {
    return (
      <LocateItemNavigationFlow
        onBack={() => setShowNavigationFlow(false)}
        onClose={onClose}
        currentRole={currentRole}
        selectedItem={selectedItem}
      />
    );
  }

  // Show mark as found flow if requested
  if (showMarkAsFoundFlow && selectedItem) {
    return (
      <MarkAsFoundFlow
        onBack={() => setShowMarkAsFoundFlow(false)}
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
                <Target className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Locate Item</h1>
                <p className="text-sm text-muted-foreground">
                  Find items in warehouse and get directions
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">

          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            <ScrollArea className="h-[calc(100vh-200px)]">
              <div className="space-y-6">
                {/* Search Section */}
                <Card className="border border-border/60 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Search className="w-4 h-4" />
                      Item Search
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Enter item name, SKU, or scan barcode..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10 pr-12 h-12"
                          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                          autoFocus
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <Barcode className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                      <Button onClick={handleSearch} className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 h-12">
                        <Search className="w-4 h-4 mr-2" />
                        Search
                      </Button>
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
                  </CardContent>
                </Card>

                {/* Item Result */}
                {selectedItem && (
                  <Card className="border-2 border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <Package className="h-5 w-5" />
                          {selectedItem.name}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Item Details Grid */}
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div>
                          <span className="text-sm font-medium text-muted-foreground">SKU</span>
                          <p className="font-mono text-foreground">{selectedItem.sku}</p>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-muted-foreground">Quantity</span>
                          <p className="text-foreground">{selectedItem.quantity} available</p>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-muted-foreground">Zone</span>
                          <p className="text-foreground">{selectedItem.zone || 'N/A'}</p>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-muted-foreground">Aisle</span>
                          <p className="text-foreground">{selectedItem.aisle || 'N/A'}</p>
                        </div>



                      </div>

                      {/* Quick Actions */}


                    </CardContent>
                  </Card>
                )}
              </div>
            </ScrollArea>
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer Actions */}
      <div className="flex-shrink-0 border-t bg-white/80 backdrop-blur-sm p-4">
        <div className="flex gap-3 max-w-none mx-auto">

          <Button onClick={onClose} className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
            <CheckCircle className="w-4 h-4 mr-2" />
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
