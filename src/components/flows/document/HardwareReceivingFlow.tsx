import { useState, useEffect, useRef } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Alert, AlertDescription } from "../../ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  Package, 
  Scan,
  CheckCircle,
  AlertTriangle,
  Search,
  Plus,
  FileText,
  Camera,
  MapPin,
  Save,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Monitor,
  Smartphone,
  Tablet,
  Tag,
  Home,
  Building,
  RefreshCw,
  Upload,
  Download,
  X,
  Check,
  Info,
  Calendar,
  User,
  Eye,
  Edit,
  Trash2,
  PenTool,
  ClipboardCheck,
  FileUp,
  RotateCcw
} from "lucide-react";
import { UserRole } from "../../../App";
import { toast } from "sonner";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface HardwareReceivingFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface ReceivingItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  expectedQuantity: number;
  receivedQuantity: number;
  condition: 'new' | 'refurbished' | 'damaged';
  merchantId: string;
  merchantName: string;
  orderNumber: string;
  location?: string;
  serialNumbers: string[];
  notes?: string;
  timestamp: Date;
  status: 'pending' | 'partial' | 'completed' | 'discrepancy';
  photos?: string[];
  damageDescription?: string;
}

interface ShipmentInfo {
  referenceNumber: string;
  supplier: string;
  expectedDate: string;
  packingSlip?: File;
  invoice?: File;
  bulkImportFile?: File;
}

type FlowStep = 'shipment' | 'scan' | 'verify' | 'condition' | 'location' | 'confirm' | 'complete';

export function HardwareReceivingFlow({ onBack, onClose, currentRole }: HardwareReceivingFlowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState<FlowStep>('shipment');
  const [scanMode, setScanMode] = useState<'barcode' | 'manual' | 'camera' | 'bulk'>('barcode');
  const [isScanning, setIsScanning] = useState(false);
  const [currentItem, setCurrentItem] = useState<ReceivingItem | null>(null);
  const [receivingSession, setReceivingSession] = useState<ReceivingItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [shipmentInfo, setShipmentInfo] = useState<ShipmentInfo>({
    referenceNumber: '',
    supplier: '',
    expectedDate: new Date().toISOString().split('T')[0]
  });
  const [serialNumberInput, setSerialNumberInput] = useState('');
  const [photoCaptures, setPhotoCaptures] = useState<string[]>([]);
  const [signature, setSignature] = useState<string>('');
  const [isDrawingSignature, setIsDrawingSignature] = useState(false);
  const [bulkItems, setBulkItems] = useState<string>('');
  
  const signatureCanvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Mock data for demonstration
  const mockReceivingData: ReceivingItem[] = [
    {
      id: 'RCV-001',
      sku: 'SQ-READER-001',
      name: 'Square Reader for Contactless and Chip',
      category: 'Card Reader',
      expectedQuantity: 5,
      receivedQuantity: 0,
      condition: 'new',
      merchantId: 'M-001',
      merchantName: 'Blue Sky Coffee',
      orderNumber: 'ORD-2024-001',
      serialNumbers: [],
      timestamp: new Date(),
      status: 'pending'
    },
    {
      id: 'RCV-002',
      sku: 'SQ-TERMINAL-001',
      name: 'Square Terminal',
      category: 'POS Terminal',
      expectedQuantity: 2,
      receivedQuantity: 0,
      condition: 'new',
      merchantId: 'M-002',
      merchantName: 'Downtown Deli',
      orderNumber: 'ORD-2024-002',
      serialNumbers: [],
      timestamp: new Date(),
      status: 'pending'
    },
    {
      id: 'RCV-003',
      sku: 'SQ-STAND-001',
      name: 'Square Stand for iPad',
      category: 'Stand',
      expectedQuantity: 3,
      receivedQuantity: 1,
      condition: 'new',
      merchantId: 'M-003',
      merchantName: 'Tech Repair Shop',
      orderNumber: 'ORD-2024-003',
      serialNumbers: ['SN123456789'],
      timestamp: new Date(),
      status: 'partial'
    }
  ];

  const [pendingItems, setPendingItems] = useState<ReceivingItem[]>(mockReceivingData);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const suppliers = [
    'Square Inc.',
    'Clover Network',
    'Toast POS',
    'Lightspeed',
    'Shopify POS',
    'Other'
  ];

  const warehouseLocations = [
    { id: 'A1-01', name: 'Aisle A1, Shelf 01', zone: 'Receiving Zone A', capacity: 100 },
    { id: 'A1-02', name: 'Aisle A1, Shelf 02', zone: 'Receiving Zone A', capacity: 100 },
    { id: 'B2-01', name: 'Aisle B2, Shelf 01', zone: 'Receiving Zone B', capacity: 150 },
    { id: 'B2-02', name: 'Aisle B2, Shelf 02', zone: 'Receiving Zone B', capacity: 150 },
    { id: 'C3-01', name: 'Aisle C3, Shelf 01', zone: 'Receiving Zone C', capacity: 200 }
  ];

  // Signature canvas handlers
  useEffect(() => {
    if (signatureCanvasRef.current && currentStep === 'confirm') {
      const canvas = signatureCanvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
      }
    }
  }, [currentStep]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    if (signatureCanvasRef.current) {
      setSignature(signatureCanvasRef.current.toDataURL());
      setIsDrawingSignature(true);
    }
  };

  const clearSignature = () => {
    const canvas = signatureCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setSignature('');
        setIsDrawingSignature(false);
      }
    }
  };

  // File upload handlers
  const handleFileUpload = (type: 'packingSlip' | 'invoice' | 'bulkImport', file: File) => {
    if (type === 'bulkImport') {
      // Parse CSV file
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setBulkItems(text);
        toast.success('CSV file loaded successfully');
      };
      reader.readAsText(file);
    }
    
    setShipmentInfo(prev => ({
      ...prev,
      [type]: file
    }));
    
    toast.success(`${type === 'packingSlip' ? 'Packing slip' : type === 'invoice' ? 'Invoice' : 'CSV file'} uploaded`);
  };

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const photoUrl = event.target?.result as string;
        setPhotoCaptures(prev => [...prev, photoUrl]);
        toast.success('Photo captured successfully');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotoCaptures(prev => prev.filter((_, i) => i !== index));
  };

  // Simulate barcode scanning
  const handleScan = async (sku?: string) => {
    setIsScanning(true);
    
    // Simulate scanning delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const scannedSku = sku || 'SQ-READER-001'; // Default to first item if no SKU provided
    const foundItem = pendingItems.find(item => item.sku === scannedSku);
    
    setIsScanning(false);
    
    if (foundItem) {
      setCurrentItem(foundItem);
      setCurrentStep('verify');
    } else {
      toast.error('Item not found in expected receiving list');
    }
  };

  const handleManualEntry = () => {
    if (searchQuery) {
      const foundItem = pendingItems.find(item => 
        item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      if (foundItem) {
        setCurrentItem(foundItem);
        setCurrentStep('verify');
      } else {
        toast.error('Item not found');
      }
    }
  };

  const handleBulkProcess = () => {
    // Parse bulk items (CSV format: SKU,Quantity)
    const lines = bulkItems.split('\n').filter(line => line.trim());
    let processed = 0;
    
    lines.forEach(line => {
      const [sku, quantity] = line.split(',').map(s => s.trim());
      const foundItem = pendingItems.find(item => item.sku === sku);
      
      if (foundItem && quantity) {
        const updatedItem: ReceivingItem = {
          ...foundItem,
          receivedQuantity: parseInt(quantity),
          status: parseInt(quantity) === foundItem.expectedQuantity ? 'completed' : 'partial',
          timestamp: new Date()
        };
        
        setReceivingSession(prev => [...prev, updatedItem]);
        setPendingItems(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
        processed++;
      }
    });
    
    toast.success(`Processed ${processed} items from bulk import`);
    setCurrentStep('complete');
  };

  const handleQuantityUpdate = (quantity: number) => {
    if (currentItem) {
      setCurrentItem({
        ...currentItem,
        receivedQuantity: quantity
      });
    }
  };

  const handleAddSerialNumber = () => {
    if (currentItem && serialNumberInput.trim()) {
      setCurrentItem({
        ...currentItem,
        serialNumbers: [...currentItem.serialNumbers, serialNumberInput.trim()]
      });
      setSerialNumberInput('');
    }
  };

  const handleRemoveSerialNumber = (index: number) => {
    if (currentItem) {
      setCurrentItem({
        ...currentItem,
        serialNumbers: currentItem.serialNumbers.filter((_, i) => i !== index)
      });
    }
  };

  const handleConditionCheck = (condition: 'new' | 'refurbished' | 'damaged') => {
    if (currentItem) {
      setCurrentItem({
        ...currentItem,
        condition: condition
      });
      setCurrentStep('location');
    }
  };

  const handleLocationAssignment = () => {
    if (currentItem && selectedLocation) {
      setCurrentItem({
        ...currentItem,
        location: selectedLocation
      });
      setCurrentStep('confirm');
    }
  };

  const handleConfirmReceiving = () => {
    if (currentItem) {
      const updatedItem: ReceivingItem = {
        ...currentItem,
        notes: notes,
        photos: photoCaptures,
        status: currentItem.receivedQuantity === currentItem.expectedQuantity ? 'completed' : 
                currentItem.receivedQuantity > 0 ? 'partial' : 'pending',
        timestamp: new Date()
      };

      // Update receiving session
      setReceivingSession(prev => [...prev, updatedItem]);
      
      // Update pending items
      setPendingItems(prev => 
        prev.map(item => 
          item.id === updatedItem.id ? updatedItem : item
        )
      );

      setCurrentStep('complete');
      toast.success('Item received successfully');
    }
  };

  const handleStartNew = () => {
    setCurrentItem(null);
    setCurrentStep('scan');
    setSearchQuery('');
    setNotes('');
    setSelectedLocation('');
    setSerialNumberInput('');
    setPhotoCaptures([]);
    clearSignature();
  };

  const handleShipmentInfoNext = () => {
    if (!shipmentInfo.referenceNumber || !shipmentInfo.supplier) {
      toast.error('Please fill in shipment reference and supplier');
      return;
    }
    setCurrentStep('scan');
    toast.success('Shipment information saved');
  };

  const getStepProgress = () => {
    const steps = ['shipment', 'scan', 'verify', 'condition', 'location', 'confirm', 'complete'];
    return ((steps.indexOf(currentStep) + 1) / steps.length) * 100;
  };

  const getDeviceIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'card reader':
        return <Monitor className="w-5 h-5" />;
      case 'pos terminal':
        return <Tablet className="w-5 h-5" />;
      case 'stand':
        return <Smartphone className="w-5 h-5" />;
      default:
        return <Package className="w-5 h-5" />;
    }
  };

  const downloadTemplate = () => {
    const csvContent = "SKU,Expected Quantity\nSQ-READER-001,5\nSQ-TERMINAL-001,2\nSQ-STAND-001,3";
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'receiving_template.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Template downloaded');
  };

  const exportSessionReport = () => {
    const report = receivingSession.map(item => 
      `${item.sku},${item.name},${item.receivedQuantity},${item.condition},${item.location || 'N/A'}`
    ).join('\n');
    
    const csvContent = "SKU,Name,Received Quantity,Condition,Location\n" + report;
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receiving_report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Report exported');
  };

  return (
    <div className="space-y-6 p-6 overflow-y-auto max-h-[calc(100vh-200px)]">
      {/* Popup Heading */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-foreground">Receive Inventory</h2>
        <Badge variant="outline" className="text-sm">
          Step {['shipment', 'scan', 'verify', 'condition', 'location', 'confirm', 'complete'].indexOf(currentStep) + 1} of 7
        </Badge>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <Progress value={getStepProgress()} className="h-2" />
      </div>

      {/* Step Content */}
      <div className="min-h-0 flex-1">
        {/* Step 1: Shipment Information */}
        {currentStep === 'shipment' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Shipment Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm">Reference / PO Number *</label>
                  <Input
                    placeholder="Enter PO or reference number"
                    value={shipmentInfo.referenceNumber}
                    onChange={(e) => setShipmentInfo(prev => ({ ...prev, referenceNumber: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm">Supplier *</label>
                  <Select value={shipmentInfo.supplier} onValueChange={(value) => setShipmentInfo(prev => ({ ...prev, supplier: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select supplier" />
                    </SelectTrigger>
                    <SelectContent>
                      {suppliers.map(supplier => (
                        <SelectItem key={supplier} value={supplier}>{supplier}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm">Expected Delivery Date</label>
                  <Input
                    type="date"
                    value={shipmentInfo.expectedDate}
                    onChange={(e) => setShipmentInfo(prev => ({ ...prev, expectedDate: e.target.value }))}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm">Packing Slip (Optional)</label>
                    <div className="flex gap-2">
                      <Input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => e.target.files?.[0] && handleFileUpload('packingSlip', e.target.files[0])}
                        className="flex-1"
                      />
                      {shipmentInfo.packingSlip && (
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          Uploaded
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm">Invoice (Optional)</label>
                    <div className="flex gap-2">
                      <Input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => e.target.files?.[0] && handleFileUpload('invoice', e.target.files[0])}
                        className="flex-1"
                      />
                      {shipmentInfo.invoice && (
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          Uploaded
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Enter the shipment details before scanning items. You can upload supporting documents for reference.
                  </AlertDescription>
                </Alert>

                <Button 
                  onClick={handleShipmentInfoNext}
                  className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                  disabled={!shipmentInfo.referenceNumber || !shipmentInfo.supplier}
                >
                  Continue to Item Scanning
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Scan Items */}
        {currentStep === 'scan' && (
          <div className="space-y-6">
            {/* Shipment Info Summary */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-transparent dark:bg-blue-950/20 rounded-lg">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4>PO: {shipmentInfo.referenceNumber}</h4>
                      <p className="text-sm text-muted-foreground">{shipmentInfo.supplier}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setCurrentStep('shipment')}>
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Scan Mode Toggle */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scan className="w-5 h-5" />
                  Scan Hardware Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={scanMode} onValueChange={(value) => setScanMode(value as typeof scanMode)}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="barcode">Barcode</TabsTrigger>
                    <TabsTrigger value="manual">Manual</TabsTrigger>
                    <TabsTrigger value="bulk">Bulk CSV</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="barcode" className="mt-4">
                    <div className="text-center space-y-4">
                      <div className="p-6 border-2 border-dashed border-border rounded-lg bg-muted">
                        {isScanning ? (
                          <div className="space-y-3">
                            <Loader2 className="w-10 h-10 animate-spin text-blue-600 mx-auto" />
                            <p className="text-muted-foreground">Scanning barcode...</p>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-blue-600 h-full rounded-full animate-pulse" style={{ width: '60%' }}></div>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <Scan className="w-10 h-10 text-muted-foreground mx-auto" />
                            <p className="text-muted-foreground">Position barcode in scanner view</p>
                            <Button onClick={() => handleScan()} className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                              <Scan className="w-4 h-4 mr-2" />
                              Start Scanning
                            </Button>
                          </div>
                        )}
                      </div>
                      
                      {/* Quick Scan Options */}
                      <div className="grid grid-cols-3 gap-2">
                        {pendingItems.slice(0, 3).map((item) => (
                          <Button
                            key={item.id}
                            variant="outline"
                            size="sm"
                            onClick={() => handleScan(item.sku)}
                            className="p-2 h-auto flex flex-col gap-1 text-xs"
                          >
                            <div className="w-5 h-5">
                              {getDeviceIcon(item.category)}
                            </div>
                            <span className="text-xs truncate w-full">{item.sku}</span>
                          </Button>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="manual" className="mt-4">
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter SKU or search item name..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleManualEntry()}
                          className="flex-1"
                        />
                        <Button onClick={handleManualEntry} className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                          <Search className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      {/* Search Results */}
                      {searchQuery && (
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {pendingItems
                            .filter(item => 
                              item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              item.name.toLowerCase().includes(searchQuery.toLowerCase())
                            )
                            .map((item) => (
                              <Card key={item.id} className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950/20 dark:bg-blue-950/20" onClick={() => {
                                setCurrentItem(item);
                                setCurrentStep('verify');
                              }}>
                                <CardContent className="p-3">
                                  <div className="flex items-center gap-3">
                                    {getDeviceIcon(item.category)}
                                    <div className="flex-1 min-w-0">
                                      <h4 className="truncate">{item.name}</h4>
                                      <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                                    </div>
                                    <Badge variant="outline">{item.status}</Badge>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="bulk" className="mt-4">
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <Input
                          type="file"
                          accept=".csv"
                          onChange={(e) => e.target.files?.[0] && handleFileUpload('bulkImport', e.target.files[0])}
                          className="flex-1"
                        />
                        <Button variant="outline" onClick={downloadTemplate}>
                          <Download className="w-4 h-4 mr-2" />
                          Template
                        </Button>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm">Or paste CSV data (SKU, Quantity format):</label>
                        <textarea
                          className="w-full p-3 border rounded-lg resize-none text-sm font-mono"
                          rows={6}
                          placeholder="SQ-READER-001,5&#10;SQ-TERMINAL-001,2&#10;SQ-STAND-001,3"
                          value={bulkItems}
                          onChange={(e) => setBulkItems(e.target.value)}
                        />
                      </div>

                      <Alert>
                        <Info className="h-4 w-4" />
                        <AlertDescription>
                          Upload a CSV file or paste data directly. Format: SKU, Expected Quantity (one per line)
                        </AlertDescription>
                      </Alert>

                      <Button 
                        onClick={handleBulkProcess}
                        className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                        disabled={!bulkItems.trim()}
                      >
                        <FileUp className="w-4 h-4 mr-2" />
                        Process Bulk Receiving
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Pending Items Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Expected Deliveries ({pendingItems.filter(i => i.status !== 'completed').length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {pendingItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-5 h-5 flex-shrink-0">
                          {getDeviceIcon(item.category)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm truncate">{item.name}</h4>
                          <p className="text-xs text-muted-foreground truncate">{item.merchantName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                        <Badge variant={item.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                          {item.receivedQuantity}/{item.expectedQuantity}
                        </Badge>
                        {item.status === 'completed' && <CheckCircle className="w-4 h-4 text-green-600" />}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 3: Verify Item Details */}
        {currentStep === 'verify' && currentItem && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Verify Item Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-transparent dark:bg-blue-950/20 rounded-lg">
                  <div className="w-8 h-8 flex-shrink-0">
                    {getDeviceIcon(currentItem.category)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg truncate">{currentItem.name}</h3>
                    <p className="text-muted-foreground">SKU: {currentItem.sku}</p>
                    <p className="text-sm text-muted-foreground">Order: {currentItem.orderNumber}</p>
                  </div>
                  <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 text-xs flex-shrink-0">Scanned</Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm">Expected Quantity</label>
                    <div className="p-3 bg-muted rounded border text-center">
                      {currentItem.expectedQuantity}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm">Received Quantity *</label>
                    <Input
                      type="number"
                      min="0"
                      max={currentItem.expectedQuantity + 10}
                      value={currentItem.receivedQuantity}
                      onChange={(e) => handleQuantityUpdate(parseInt(e.target.value) || 0)}
                      className="text-center"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm">Merchant Information</label>
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Building className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <span className="text-sm truncate">{currentItem.merchantName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">ID: {currentItem.merchantId}</span>
                    </div>
                  </div>
                </div>

                {/* Serial Numbers (for trackable items) */}
                {currentItem.category.toLowerCase() === 'pos terminal' && (
                  <div className="space-y-2">
                    <label className="text-sm">Serial Numbers (Optional)</label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter serial number"
                        value={serialNumberInput}
                        onChange={(e) => setSerialNumberInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddSerialNumber()}
                      />
                      <Button onClick={handleAddSerialNumber} variant="outline">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    {currentItem.serialNumbers.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {currentItem.serialNumbers.map((sn, index) => (
                          <Badge key={index} variant="secondary" className="flex items-center gap-1">
                            {sn}
                            <X 
                              className="w-3 h-3 cursor-pointer hover:text-red-600" 
                              onClick={() => handleRemoveSerialNumber(index)}
                            />
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {currentItem.receivedQuantity !== currentItem.expectedQuantity && (
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      Quantity discrepancy detected. Expected {currentItem.expectedQuantity}, received {currentItem.receivedQuantity}.
                    </AlertDescription>
                  </Alert>
                )}

                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    onClick={() => setCurrentStep('scan')}
                    className="flex-1"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Button 
                    onClick={() => setCurrentStep('condition')}
                    className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    disabled={currentItem.receivedQuantity === 0}
                  >
                    Continue to Quality Check
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Quality Inspection */}
        {currentStep === 'condition' && currentItem && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5" />
                Quality Inspection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Button
                    variant={currentItem.condition === 'new' ? 'default' : 'outline'}
                    onClick={() => handleConditionCheck('new')}
                    className="h-24 flex flex-col gap-2"
                  >
                    <CheckCircle className="w-6 h-6" />
                    <span>New</span>
                    <span className="text-xs">Perfect condition, factory sealed</span>
                  </Button>
                  
                  <Button
                    variant={currentItem.condition === 'damaged' ? 'destructive' : 'outline'}
                    onClick={() => setCurrentItem({ ...currentItem, condition: 'damaged' })}
                    className="h-24 flex flex-col gap-2"
                  >
                    <AlertTriangle className="w-6 h-6" />
                    <span>Damaged</span>
                    <span className="text-xs">Requires attention</span>
                  </Button>
                </div>

                {currentItem.condition === 'damaged' && (
                  <div className="space-y-4">
                    <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        Damaged items require supervisor approval and special handling.
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2">
                      <label className="text-sm">Damage Description *</label>
                      <textarea
                        className="w-full p-3 border rounded-lg resize-none text-sm"
                        rows={3}
                        placeholder="Describe the damage in detail..."
                        value={currentItem.damageDescription || ''}
                        onChange={(e) => setCurrentItem({ ...currentItem, damageDescription: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm">Capture Photos of Damage *</label>
                      <label htmlFor="damage-photo-input">
                        <Input
                          id="damage-photo-input"
                          type="file"
                          accept="image/*"
                          multiple
                          capture="environment"
                          onChange={handlePhotoCapture}
                          className="hidden"
                        />
                        <Button 
                          type="button"
                          variant="outline" 
                          className="w-full"
                          onClick={() => document.getElementById('damage-photo-input')?.click()}
                        >
                          <Camera className="w-4 h-4 mr-2" />
                          Take Photo
                        </Button>
                      </label>

                      {photoCaptures.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 mt-2">
                          {photoCaptures.map((photo, index) => (
                            <div key={index} className="relative">
                              <img src={photo} alt={`Damage ${index + 1}`} className="w-full h-24 object-cover rounded-lg" />
                              <Button
                                size="sm"
                                variant="destructive"
                                className="absolute top-1 right-1 h-6 w-6 p-0"
                                onClick={() => handleRemovePhoto(index)}
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Button 
                        onClick={() => {
                          toast.success('Item marked for return to supplier');
                          onBack();
                        }}
                        variant="outline"
                        className="w-full border-red-300 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 dark:bg-red-950/20"
                        disabled={!currentItem.damageDescription || photoCaptures.length === 0}
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Return to Supplier
                      </Button>

                      <Button 
                        onClick={() => setCurrentStep('location')}
                        className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                        disabled={!currentItem.damageDescription || photoCaptures.length === 0}
                      >
                        Continue with Damage Report
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 5: Location Assignment */}
        {currentStep === 'location' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Assign Storage Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-3 max-h-80 overflow-y-auto">
                  {warehouseLocations.map((location) => (
                    <Button
                      key={location.id}
                      variant={selectedLocation === location.id ? 'default' : 'outline'}
                      onClick={() => setSelectedLocation(location.id)}
                      className="h-auto p-4 justify-start"
                    >
                      <div className="flex items-center gap-4 w-full">
                        <div className="p-2 bg-muted rounded-lg flex-shrink-0">
                          <Home className="w-4 h-4" />
                        </div>
                        <div className="text-left flex-1 min-w-0">
                          <div className="truncate">{location.name}</div>
                          <div className="text-sm text-muted-foreground truncate">{location.zone}</div>
                          <div className="text-xs text-muted-foreground">Capacity: {location.capacity} units</div>
                        </div>
                        {selectedLocation === location.id && (
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                        )}
                      </div>
                    </Button>
                  ))}
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Select the warehouse location where this item will be stored. Consider item type and available space.
                  </AlertDescription>
                </Alert>

                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    onClick={() => setCurrentStep('condition')}
                    className="flex-1"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Button 
                    onClick={handleLocationAssignment}
                    className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    disabled={!selectedLocation}
                  >
                    Assign Location
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 6: Confirmation with Signature */}
        {currentStep === 'confirm' && currentItem && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Confirm Receiving
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Summary */}
                <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h3 className="mb-3">Receiving Summary</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-muted-foreground">Item:</span>
                      <p className="truncate">{currentItem.name}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">SKU:</span>
                      <p>{currentItem.sku}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Quantity:</span>
                      <p>{currentItem.receivedQuantity}/{currentItem.expectedQuantity}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Condition:</span>
                      <Badge variant={currentItem.condition === 'new' ? 'default' : 
                                    currentItem.condition === 'refurbished' ? 'secondary' : 'destructive'} 
                             className="text-xs">
                        {currentItem.condition}
                      </Badge>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Location:</span>
                      <p className="truncate">{selectedLocation}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Merchant:</span>
                      <p className="truncate">{currentItem.merchantName}</p>
                    </div>
                    {currentItem.serialNumbers.length > 0 && (
                      <div className="col-span-2">
                        <span className="text-muted-foreground">Serial Numbers:</span>
                        <p className="truncate">{currentItem.serialNumbers.join(', ')}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <label className="text-sm">Additional Notes (Optional)</label>
                  <textarea
                    className="w-full p-3 border rounded-lg resize-none text-sm"
                    rows={3}
                    placeholder="Any additional observations or notes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                {/* Digital Signature */}
                <div className="space-y-2">
                  <label className="text-sm">Signature *</label>
                  <div className="border-2 border-dashed rounded-lg p-2 bg-card">
                    <canvas
                      ref={signatureCanvasRef}
                      width={400}
                      height={150}
                      className="w-full border rounded cursor-crosshair touch-none"
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                    />
                    <div className="flex justify-between items-center mt-2">
                      <p className="text-xs text-muted-foreground">Sign above to confirm receiving</p>
                      <Button size="sm" variant="ghost" onClick={clearSignature}>
                        <RefreshCw className="w-3 h-3 mr-1" />
                        Clear
                      </Button>
                    </div>
                  </div>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Your signature confirms that you have received and inspected the items as described above.
                  </AlertDescription>
                </Alert>

                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    onClick={() => setCurrentStep('location')}
                    className="flex-1"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Button 
                    onClick={handleConfirmReceiving}
                    className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:opacity-90"
                    disabled={!isDrawingSignature}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Confirm Receiving
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 7: Complete */}
        {currentStep === 'complete' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Receiving Complete
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {currentItem && (
                    <div className="p-4 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-green-700">Processed Item:</span>
                          <p className="truncate">{currentItem.name}</p>
                        </div>
                        <div>
                          <span className="text-green-700">Quantity Received:</span>
                          <p>{currentItem.receivedQuantity} units</p>
                        </div>
                        <div>
                          <span className="text-green-700">Storage Location:</span>
                          <p>{selectedLocation}</p>
                        </div>
                        <div>
                          <span className="text-green-700">Status:</span>
                          <Badge variant="default" className="bg-green-600">
                            {currentItem.status === 'completed' ? 'Fully Received' : 'Partial'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      onClick={handleStartNew}
                      className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Receive Another Item
                    </Button>
                    <Button variant="outline" onClick={onClose}>
                      Finish Session
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Session Summary */}
            {receivingSession.length > 0 && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Session Summary ({receivingSession.length} items)</CardTitle>
                    <Button size="sm" variant="outline" onClick={exportSessionReport}>
                      <Download className="w-4 h-4 mr-2" />
                      Export Report
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {receivingSession.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg bg-muted">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className="w-5 h-5 flex-shrink-0">
                            {getDeviceIcon(item.category)}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h4 className="text-sm truncate">{item.name}</h4>
                            <p className="text-xs text-muted-foreground">
                              {item.receivedQuantity} units • {item.location}
                            </p>
                          </div>
                        </div>
                        <Badge variant={item.status === 'completed' ? 'default' : 'secondary'} className="text-xs flex-shrink-0">
                          {item.status === 'completed' ? 'Complete' : 'Partial'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>


    </div>
  );
}
