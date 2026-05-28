import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Checkbox } from "../../ui/checkbox";
import { Label } from "../../ui/label";
import {
  Package,
  Search,
  CheckCircle,
  X,
  Filter,
  Archive,
  Printer,
  Scan,
  CreditCard,
  Cable,
  Wrench
} from "lucide-react";
import { UserRole } from "../../../App";

interface FilterCategoryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface CategoryData {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  count: number;
  subcategories: string[];
  description: string;
}

export function FilterCategoryFlow({ onBack, onClose, currentRole }: FilterCategoryFlowProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const categories: CategoryData[] = [
    {
      id: "terminals",
      name: "POS Terminals",
      icon: Archive,
      count: 145,
      subcategories: ["Touch Screen", "Traditional", "Mobile", "Tablet-based"],
      description: "Point of sale terminal devices"
    },
    {
      id: "printers",
      name: "Receipt Printers",
      icon: Printer,
      count: 89,
      subcategories: ["Thermal", "Dot Matrix", "Inkjet", "Wireless"],
      description: "Receipt and document printers"
    },
    {
      id: "scanners",
      name: "Barcode Scanners",
      icon: Scan,
      count: 156,
      subcategories: ["Handheld", "Fixed Mount", "2D", "1D", "Bluetooth"],
      description: "Barcode and QR code scanners"
    },
    {
      id: "cash-drawers",
      name: "Cash Drawers",
      icon: Package,
      count: 67,
      subcategories: ["Standard", "Heavy Duty", "Compact", "Locking"],
      description: "Cash storage and management"
    },
    {
      id: "payment",
      name: "Payment Devices",
      icon: CreditCard,
      count: 203,
      subcategories: ["Card Readers", "PIN Pads", "NFC", "EMV", "Contactless"],
      description: "Payment processing devices"
    },
    {
      id: "accessories",
      name: "Accessories",
      icon: Wrench,
      count: 324,
      subcategories: ["Stands", "Mounts", "Covers", "Cases", "Tools"],
      description: "Hardware accessories and tools"
    },
    {
      id: "cables",
      name: "Cables & Connectors",
      icon: Cable,
      count: 445,
      subcategories: ["USB", "Serial", "Ethernet", "Power", "Audio"],
      description: "Connection cables and adapters"
    }
  ];

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.subcategories.some(sub => 
      sub.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleSubcategoryToggle = (subcategory: string) => {
    setSelectedSubcategories(prev => 
      prev.includes(subcategory)
        ? prev.filter(sub => sub !== subcategory)
        : [...prev, subcategory]
    );
  };

  const handleSelectAll = () => {
    if (selectedCategories.length === categories.length) {
      setSelectedCategories([]);
      setSelectedSubcategories([]);
    } else {
      setSelectedCategories(categories.map(cat => cat.id));
    }
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSubcategories([]);
    setSearchTerm("");
  };

  const applyFilters = () => {
    console.log("Applied category filters:", {
      categories: selectedCategories,
      subcategories: selectedSubcategories
    });
    onClose();
  };

  const getTotalSelected = () => selectedCategories.length + selectedSubcategories.length;

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search categories..."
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
                {getTotalSelected()} filter{getTotalSelected() !== 1 ? 's' : ''} selected
              </span>
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="h-3 w-3 mr-1" />
                Clear
              </Button>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {selectedCategories.map(catId => {
                const category = categories.find(c => c.id === catId);
                return category ? (
                  <Badge key={catId} variant="secondary" className="text-xs">
                    {category.name}
                  </Badge>
                ) : null;
              })}
              {selectedSubcategories.map(sub => (
                <Badge key={sub} variant="outline" className="text-xs">
                  {sub}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="flex gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleSelectAll}
          className="flex-1"
        >
          {selectedCategories.length === categories.length ? "Deselect All" : "Select All"}
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={clearFilters}
          className="flex-1"
        >
          Clear Filters
        </Button>
      </div>

      {/* Categories List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredCategories.map(category => {
          const CategoryIcon = category.icon;
          const isSelected = selectedCategories.includes(category.id);
          
          return (
            <Card 
              key={category.id} 
              className={`transition-all cursor-pointer hover:shadow-md ${
                isSelected ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' : 'border-border'
              }`}
              onClick={() => handleCategoryToggle(category.id)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      isSelected ? 'bg-transparent dark:bg-blue-950/30' : 'bg-muted'
                    }`}>
                      <CategoryIcon className={`h-4 w-4 ${
                        isSelected ? 'text-blue-600' : 'text-muted-foreground'
                      }`} />
                    </div>
                    <div>
                      <CardTitle className="text-base">{category.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {category.count} items
                    </Badge>
                    <Checkbox
                      checked={isSelected}
                      onChange={() => handleCategoryToggle(category.id)}
                    />
                  </div>
                </div>
              </CardHeader>
              
              {/* Subcategories */}
              <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-2">
                  {category.subcategories.map(subcategory => (
                    <div 
                      key={subcategory} 
                      className="flex items-center space-x-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Checkbox
                        id={`${category.id}-${subcategory}`}
                        checked={selectedSubcategories.includes(subcategory)}
                        onCheckedChange={() => handleSubcategoryToggle(subcategory)}
                      />
                      <Label 
                        htmlFor={`${category.id}-${subcategory}`} 
                        className="text-xs cursor-pointer"
                      >
                        {subcategory}
                      </Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredCategories.length === 0 && (
        <div className="text-center py-8">
          <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Categories Found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search terms
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Cancel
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
