import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  FileText, 
  Package, 
  User, 
  Truck, 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  Edit, 
  Save, 
  X, 
  Calendar, 
  CheckCircle,
  Info,
  Star,
  Copy,
  ExternalLink,
  History,
  DollarSign,
  Weight,
  Download,
  Paperclip,
  Camera,
  RefreshCw
} from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Separator } from "../../ui/separator";
import { UserRole } from "../../../App";
import {
  defaultShipmentData,
  packageDetails,
  statusHistory,
  deliveryDocuments,
  financialDetails
} from "../constants/dispatchFlowData";
import {
  getStatusColor,
  getPriorityColor,
  formatDate,
  formatCurrency
} from "../utils/dispatchFlowUtils";

interface ShipmentDetailsData {
  id: string;
  orderNumber: string;
  trackingNumber: string;
  merchant: string;
  merchantContact: string;
  merchantName: string;
  merchantPhone: string;
  merchantEmail: string;
  driver: string;
  driverPhone: string;
  vehicle: string;
  estimatedDelivery: string;
  scheduledDelivery: string;
  totalWeight: string;
  totalValue: string;
  distance: string;
  dispatchTime: string;
  status: string;
  priority: string;
  signatureRequired: boolean;
}

interface DispatchShipmentDetailsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  shipmentData?: ShipmentDetailsData;
}

export function DispatchShipmentDetailsFlow({ onBack, onClose, currentRole, shipmentData }: DispatchShipmentDetailsFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const shipment = shipmentData || defaultShipmentData;

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setEditing(false);
    }, 1500);
  };

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Shipment Header */}
      <Card className="border border-border/60">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Package className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">{shipment.id}</h2>
                <p className="text-muted-foreground">{shipment.orderNumber} • {shipment.trackingNumber}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className={getStatusColor(shipment.status)}>
                    {shipment.status.replace('-', ' ')}
                  </Badge>
                  <Badge className={getPriorityColor(shipment.priority)}>
                    {shipment.priority.toUpperCase()} Priority
                  </Badge>
                  {shipment.signatureRequired && (
                    <Badge variant="outline">Signature Required</Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Copy className="w-4 h-4 mr-2" />
                Copy ID
              </Button>
              <Button variant="outline" size="sm">
                <ExternalLink className="w-4 h-4 mr-2" />
                Track External
              </Button>
            </div>
          </div>

          {/* Key Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <h4 className="font-medium text-foreground mb-2">Merchant</h4>
              <p className="text-sm font-medium">{shipment.merchant}</p>
              <p className="text-sm text-muted-foreground">{shipment.merchantContact}</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Merchant</h4>
              <p className="text-sm font-medium">{shipment.merchantName}</p>
              <p className="text-sm text-muted-foreground">{shipment.merchantPhone}</p>
              <p className="text-sm text-muted-foreground">{shipment.merchantEmail}</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Driver</h4>
              <p className="text-sm font-medium">{shipment.driver}</p>
              <p className="text-sm text-muted-foreground">{shipment.driverPhone}</p>
              <p className="text-sm text-muted-foreground">{shipment.vehicle}</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Delivery</h4>
              <p className="text-sm font-medium">{shipment.estimatedDelivery}</p>
              <p className="text-sm text-muted-foreground">Scheduled: {shipment.scheduledDelivery}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Package Details */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-4 h-4" />
            Package Details ({packageDetails.length} items)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {packageDetails.map((pkg) => (
              <div key={pkg.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div>
                  <h4 className="font-medium">{pkg.description}</h4>
                  <p className="text-sm text-muted-foreground">{pkg.id} • {pkg.weight} • {pkg.dimensions}</p>
                  <div className="flex items-center gap-2 mt-1">
                    {pkg.fragile && <Badge variant="outline" className="text-orange-700 bg-transparent dark:bg-orange-950/20">Fragile</Badge>}
                    {pkg.hazardous && <Badge variant="outline" className="text-red-700 bg-transparent dark:bg-red-950/20">Hazardous</Badge>}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">{pkg.value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-border/60">
          <CardContent className="p-4 text-center">
            <Weight className="w-8 h-8 mx-auto mb-2 text-blue-600" />
            <p className="text-sm text-muted-foreground">Total Weight</p>
            <p className="text-lg font-semibold">{shipment.totalWeight}</p>
          </CardContent>
        </Card>
        <Card className="border border-border/60">
          <CardContent className="p-4 text-center">
            <DollarSign className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <p className="text-sm text-muted-foreground">Total Value</p>
            <p className="text-lg font-semibold">{shipment.totalValue}</p>
          </CardContent>
        </Card>
        <Card className="border border-border/60">
          <CardContent className="p-4 text-center">
            <MapPin className="w-8 h-8 mx-auto mb-2 text-purple-600" />
            <p className="text-sm text-muted-foreground">Distance</p>
            <p className="text-lg font-semibold">{shipment.distance}</p>
          </CardContent>
        </Card>
        <Card className="border border-border/60">
          <CardContent className="p-4 text-center">
            <Clock className="w-8 h-8 mx-auto mb-2 text-orange-600" />
            <p className="text-sm text-muted-foreground">Dispatch Time</p>
            <p className="text-lg font-semibold">{shipment.dispatchTime}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderHistoryTab = () => (
    <Card className="border border-border/60">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="w-4 h-4" />
          Status History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {statusHistory.map((event, index) => (
            <div key={event.id} className="flex items-start gap-4">
              <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-foreground">{event.status}</h4>
                  <span className="text-sm text-muted-foreground">{formatDate(event.timestamp)}</span>
                </div>
                <p className="text-sm text-muted-foreground">{event.notes}</p>
                <p className="text-xs text-muted-foreground mt-1">📍 {event.location} • By {event.user}</p>
              </div>
              {index < statusHistory.length - 1 && (
                <div className="w-px h-8 bg-gray-200 ml-4" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const renderDocumentsTab = () => (
    <Card className="border border-border/60">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Delivery Documents
          </CardTitle>
          <Button variant="outline" size="sm">
            <Paperclip className="w-4 h-4 mr-2" />
            Upload Document
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {deliveryDocuments.map((doc) => (
            <div key={doc.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="w-8 h-8 text-muted-foreground" />
                <div>
                  <h4 className="font-medium">{doc.name}</h4>
                  <p className="text-sm text-muted-foreground">{doc.type} • {doc.size}</p>
                  <p className="text-xs text-muted-foreground">Uploaded by {doc.uploadedBy} on {formatDate(doc.uploadedAt)}</p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const renderFinancialTab = () => (
    <Card className="border border-border/60">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="w-4 h-4" />
          Financial Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{financialDetails.subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax</span>
              <span className="font-medium">{financialDetails.tax}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-medium">{financialDetails.shipping}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Insurance</span>
              <span className="font-medium">{financialDetails.insurance}</span>
            </div>
          </div>
          <Separator />
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>{financialDetails.total}</span>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment Method</span>
              <span className="font-medium">{financialDetails.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment Status</span>
              <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">{financialDetails.paymentStatus}</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Invoice Number</span>
              <span className="font-medium">{financialDetails.invoiceNumber}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">

          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <FileText className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Shipment Details</h1>
            <p className="text-sm text-muted-foreground">Complete information for {shipment.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {editing ? (
            <>
              <Button variant="outline" onClick={() => setEditing(false)}>
                Cancel
              </Button>
              <Button 
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </>
          ) : (
            <>
              {currentRole !== "fulfillment-staff" && (
                <Button variant="outline" onClick={() => setEditing(true)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <AsyncDataContainer isLoading={isLoading}>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="financial">Financial</TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="overview" className="mt-0">
                {renderOverviewTab()}
              </TabsContent>
              <TabsContent value="history" className="mt-0">
                {renderHistoryTab()}
              </TabsContent>
              <TabsContent value="documents" className="mt-0">
                {renderDocumentsTab()}
              </TabsContent>
              <TabsContent value="financial" className="mt-0">
                {renderFinancialTab()}
              </TabsContent>
            </div>
          </Tabs>
          </AsyncDataContainer>
        </div>
      </div>
    </div>
  );
}
