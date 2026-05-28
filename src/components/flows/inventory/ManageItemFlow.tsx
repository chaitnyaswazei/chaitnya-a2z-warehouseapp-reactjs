import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import {
  Settings,
  Package,
  History,
  BarChart3,
  Trash2,
  Archive,
  RefreshCw,
  Clock,
  User,
  MapPin
} from "lucide-react";
import { UserRole } from "../../../App";
import { UpdateStockFlow } from "./UpdateStockFlow";
import { ArchiveItemFlow } from "./ArchiveItemFlow";
import { DeleteItemFlow } from "./DeleteItemFlow";

interface ManageItemFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function ManageItemFlow({ onBack, onClose, currentRole }: ManageItemFlowProps) {
  const [activeTab, setActiveTab] = useState("details");
  const [showUpdateStock, setShowUpdateStock] = useState(false);
  const [showArchiveItem, setShowArchiveItem] = useState(false);
  const [showDeleteItem, setShowDeleteItem] = useState(false);

  const itemData = {
    name: "POS Terminal Pro",
    sku: "PT-PRO-2024",
    category: "Terminals",
    status: "active",
    currentStock: 45,
    location: "Zone A, Bin 15",
    lastUpdated: "2024-01-15 14:30",
    createdBy: "Admin",
    supplier: "TechCorp Inc."
  };

  const recentActivity = [
    { id: 1, action: "Stock adjusted", user: "John Smith", time: "2 hours ago", details: "+5 units" },
    { id: 2, action: "Location changed", user: "Sarah Johnson", time: "1 day ago", details: "A1-B1 → A1-B2" },
    { id: 3, action: "Price updated", user: "Manager", time: "3 days ago", details: "$450 → $475" }
  ];

  const handleUpdateStock = () => {
    setShowUpdateStock(true);
  };

  const handleArchiveItem = () => {
    setShowArchiveItem(true);
  };

  const handleDeleteItem = () => {
    setShowDeleteItem(true);
  };

  // Show update stock flow if requested
  if (showUpdateStock) {
    return (
      <UpdateStockFlow
        onBack={() => setShowUpdateStock(false)}
        onClose={onClose}
        currentRole={currentRole}
        selectedItem={itemData}
      />
    );
  }

  // Show archive item flow if requested
  if (showArchiveItem) {
    return (
      <ArchiveItemFlow
        onBack={() => setShowArchiveItem(false)}
        onClose={onClose}
        currentRole={currentRole}
        selectedItem={itemData}
      />
    );
  }

  // Show delete item flow if requested
  if (showDeleteItem) {
    return (
      <DeleteItemFlow
        onBack={() => setShowDeleteItem(false)}
        onClose={onClose}
        currentRole={currentRole}
        selectedItem={itemData}
      />
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              {itemData.name}
            </CardTitle>
            <Badge variant="secondary" className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
              {itemData.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="font-medium">SKU:</span>
              <p>{itemData.sku}</p>
            </div>
            <div>
              <span className="font-medium">Category:</span>
              <p>{itemData.category}</p>
            </div>
            <div>
              <span className="font-medium">Stock:</span>
              <p className="text-lg font-bold text-blue-600">{itemData.currentStock}</p>
            </div>
            <div>
              <span className="font-medium">Location:</span>
              <p>{itemData.location}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="space-y-4">
          <Card>
            <CardContent className="p-4">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Supplier:</span>
                  <span>{itemData.supplier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Updated:</span>
                  <span>{itemData.lastUpdated}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created By:</span>
                  <span>{itemData.createdBy}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <Card key={activity.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{activity.action}</h4>
                      <p className="text-sm text-muted-foreground">by {activity.user}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">{activity.time}</p>
                      <p className="text-xs text-muted-foreground">{activity.details}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>


      </Tabs>

      <div className="flex gap-3 pt-4">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Back
        </Button>
        <Button onClick={onClose} className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
          Done
        </Button>
      </div>
    </div>
  );
}
